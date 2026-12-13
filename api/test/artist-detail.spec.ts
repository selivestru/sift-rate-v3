import { NotFoundException, ServiceUnavailableException } from '@nestjs/common'

import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RedisService } from '~/infrastructure/redis/redis.service'
import { ArtistService } from '~/modules/media/services/artist.service'
import { MediaCacheService } from '~/modules/media/services/media-cache.service'
import type { SpotifyClientService } from '~/modules/media/services/spotify-client.service'

const artist = { id: '0TnOYISbd1XYRBk9myaseg', name: 'A & B' }
const guest = { id: '4Z8W4fKeB5YxbusRsdQVPb', name: 'Guest' }
const track = { id: 'track', name: 'Duet', artists: [guest, artist], duration_ms: 120900 }
const album = { id: 'album', name: 'Debut', release_date: '2025' }

const setup = (respond: (url: URL) => unknown) => {
  const requests: URL[] = []
  const entries = new Map<string, string>()
  const cache = new MediaCacheService({
    get: (key: string) => Promise.resolve(entries.get(key)),
    set: (key: string, value: string) => Promise.resolve(entries.set(key, value)),
  } as unknown as RedisService)
  const spotify = {
    get: (path: string) => {
      const url = new URL(path, 'https://api.spotify.com')
      requests.push(url)
      return Promise.resolve(respond(url))
    },
  } as SpotifyClientService
  return { service: new ArtistService(spotify, cache), requests }
}

void test('shares cached artist data with credits without excluding the current album or track from the profile', async () => {
  const { service, requests } = setup(({ pathname }) => {
    if (pathname.endsWith('/albums')) return { items: [album], next: null, limit: 10 }
    if (pathname === '/search') {
      const namesake = { ...track, id: 'other', artists: [{ ...artist, id: 'other' }] }
      return { tracks: { items: [namesake, track, track] } }
    }
    if (pathname.endsWith(guest.id)) return guest
    return {
      ...artist,
      images: [{ url: 'portrait' }],
      external_urls: { spotify: `https://open.spotify.com/artist/${artist.id}` },
    }
  })
  const credits = await service.getMusicCredits([artist, guest], {
    excludeAlbumId: album.id,
    excludeTrackId: track.id,
  })
  assert.deepEqual(credits.topTracks, [])
  assert.deepEqual(credits.artistAlbums, [])
  assert.deepEqual(
    credits.contributors.map((item) => item.pictureUrl),
    ['portrait', null],
  )

  const profile = await service.getById(artist.id)
  assert.equal(profile.spotifyUrl, `https://open.spotify.com/artist/${artist.id}`)
  assert.equal(profile.pictureUrl, 'portrait')
  assert.deepEqual(profile.tracks, [
    { id: track.id, title: 'Duet', artistName: guest.name, coverUrl: null, duration: 121 },
  ])
  assert.equal((await service.getReleases(artist.id)).items[0].id, album.id)
  assert.equal(requests.length, 4)
  const search = requests.find((url) => url.pathname === '/search')
  assert.equal(search?.searchParams.get('q'), `artist:"${artist.name}"`)
})

void test('paginates by Spotify offset, not by deduplicated item count, and caches pages separately', async () => {
  const { service, requests } = setup(({ searchParams }) =>
    searchParams.get('offset') === '0'
      ? { items: [album, album], next: 'next-page', limit: 10 }
      : { items: [], next: null, limit: 10 },
  )
  const first = await service.getReleases(artist.id)
  assert.deepEqual(first, {
    items: [{ id: album.id, title: album.name, coverUrl: null, releaseDate: '2025' }],
    nextOffset: 10,
  })
  assert.deepEqual(await service.getReleases(artist.id, 10), { items: [], nextOffset: null })
  assert.deepEqual(await service.getReleases(artist.id), first)
  assert.equal(requests.length, 2)
  assert.equal(requests[0].pathname, `/artists/${artist.id}/albums`)
  assert.equal(requests[0].searchParams.get('limit'), '10')
  assert.equal(requests[1].searchParams.get('offset'), '10')
})

void test('preserves the profile when search fails and does not cache failed requests', async () => {
  let fail = true
  const { service } = setup(({ pathname }) => {
    if (pathname === `/artists/${artist.id}`) return artist
    if (fail) throw new ServiceUnavailableException()
    return { tracks: { items: [track] } }
  })
  assert.deepEqual(await service.getById(artist.id), {
    ...artist,
    pictureUrl: null,
    spotifyUrl: null,
    tracks: [],
  })
  await assert.rejects(service.getReleases(artist.id), ServiceUnavailableException)
  fail = false
  assert.equal((await service.getById(artist.id)).tracks.length, 1)
})

void test('propagates missing artist errors without searching for tracks', async () => {
  const { service, requests } = setup(() => {
    throw new NotFoundException()
  })
  await assert.rejects(service.getById(artist.id), NotFoundException)
  assert.equal(requests.length, 1)
})
