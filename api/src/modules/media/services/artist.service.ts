import { Injectable } from '@nestjs/common'

import type {
  ArtistDetail,
  ArtistProfile,
  ArtistReleases,
  SpotifyArtistRaw,
  SpotifyArtistReleasesRaw,
} from '../types/artist.types'
import type { MusicContributor, MusicTrackRailItem } from '../types/music.types'
import type { SpotifyArtistRef, TrackSearchResult } from '../types/track.types'
import {
  buildDetailCacheKey,
  DETAIL_CACHE_TTL_SECONDS,
  resolveMusicDetailTtlSeconds,
} from '../utils/media-cache-policy'
import { MediaCacheService } from './media-cache.service'
import { pickSpotifyImage, SpotifyClientService } from './spotify-client.service'

const PAGE_SIZE = 10
const MARKET = 'US'

@Injectable()
export class ArtistService {
  constructor(
    private readonly spotify: SpotifyClientService,
    private readonly cache: MediaCacheService,
  ) {}

  async getById(id: string): Promise<ArtistDetail> {
    const profile = await this.getProfile(id)
    const tracks = await this.getTracks(profile).catch(() => [])
    return { ...profile, tracks }
  }

  async getReleases(id: string, offset = 0): Promise<ArtistReleases> {
    const key = `${buildDetailCacheKey('artist', id)}:releases:${MARKET}:${offset}`
    const cached = await this.cache.get<ArtistReleases>(key, { invalidateAcrossMusicRelease: true })
    if (cached) return cached

    const page = await this.spotify.get<SpotifyArtistReleasesRaw>(
      `/artists/${id}/albums?include_groups=album,single,compilation&market=${MARKET}&limit=${PAGE_SIZE}&offset=${offset}`,
    )
    const albums = new Map(page.items.map((album) => [album.id, album]))
    const releases: ArtistReleases = {
      items: Array.from(albums.values(), (album) => ({
        id: album.id,
        title: album.name,
        coverUrl: pickSpotifyImage(album.images),
        releaseDate: album.release_date ?? '',
      })),
      nextOffset: page.next ? offset + page.limit : null,
    }

    await this.cache.set(key, releases, resolveMusicDetailTtlSeconds())
    return releases
  }

  async getMusicCredits(
    artists: SpotifyArtistRef[] = [],
    { excludeAlbumId, excludeTrackId }: { excludeAlbumId?: string; excludeTrackId?: string },
  ) {
    const primary = artists[0]
    const unique = new Map(artists.map((artist) => [artist.id, artist]))
    const [contributors, tracks, releases] = await Promise.all([
      Promise.all(Array.from(unique.values(), (artist) => this.getContributor(artist))),
      primary?.id ? this.getTracks(primary).catch(() => []) : [],
      primary?.id ? this.getReleases(primary.id).catch(() => null) : null,
    ])

    return {
      contributors,
      topTracks: tracks.filter((track) => track.id !== excludeTrackId),
      artistAlbums: releases?.items.filter((album) => album.id !== excludeAlbumId) ?? [],
    }
  }

  private async getContributor(artist: SpotifyArtistRef): Promise<MusicContributor> {
    const profile = artist.id ? await this.getProfile(artist.id).catch(() => null) : null
    return {
      id: artist.id,
      name: artist.name,
      pictureUrl: profile?.pictureUrl ?? null,
      role: 'Artist',
    }
  }

  private async getProfile(id: string): Promise<ArtistProfile> {
    const key = buildDetailCacheKey('artist', id)
    const cached = await this.cache.get<ArtistProfile>(key)
    if (cached) return cached

    const artist = await this.spotify.get<SpotifyArtistRaw>(`/artists/${id}`)
    const profile: ArtistProfile = {
      id: artist.id,
      name: artist.name,
      pictureUrl: pickSpotifyImage(artist.images),
      spotifyUrl: artist.external_urls?.spotify ?? null,
    }

    await this.cache.set(key, profile, DETAIL_CACHE_TTL_SECONDS.fresh)
    return profile
  }

  private async getTracks(artist: SpotifyArtistRef): Promise<MusicTrackRailItem[]> {
    if (!artist.name.trim()) return []

    const key = `${buildDetailCacheKey('artist', artist.id)}:tracks:${MARKET}`
    const cached = await this.cache.get<MusicTrackRailItem[]>(key, {
      invalidateAcrossMusicRelease: true,
    })
    if (cached) return cached

    const query = encodeURIComponent(`artist:"${artist.name}"`)
    const result = await this.spotify.get<TrackSearchResult>(
      `/search?type=track&q=${query}&market=${MARKET}&limit=${PAGE_SIZE}`,
    )
    const tracks = new Map<string, MusicTrackRailItem>()
    for (const track of result.tracks?.items ?? []) {
      if (!track.artists?.some(({ id }) => id === artist.id)) continue
      tracks.set(track.id, {
        id: track.id,
        title: track.name,
        artistName: track.artists[0].name,
        coverUrl: pickSpotifyImage(track.album?.images),
        duration: Math.round(track.duration_ms / 1000),
      })
    }

    const items = [...tracks.values()]
    await this.cache.set(key, items, resolveMusicDetailTtlSeconds())
    return items
  }
}
