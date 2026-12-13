import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { TmdbPersonDetailRaw } from '~/modules/media/types/person.types'
import { mapPersonDetail } from '~/modules/media/utils/person-detail'

const person: TmdbPersonDetailRaw = {
  id: 31,
  name: 'Tom Hanks',
  biography: '',
  profile_path: null,
  birthday: null,
  deathday: null,
  place_of_birth: null,
}

void test('maps movies and TV shows with the same ID separately and merges repeated roles', () => {
  const movie = {
    id: 12,
    media_type: 'movie' as const,
    title: 'Film',
    release_date: '2001-01-01',
    poster_path: '/poster.jpg',
    vote_count: 5,
  }
  const { filmography } = mapPersonDetail({
    ...person,
    combined_credits: {
      cast: [
        { ...movie, character: 'First' },
        {
          id: 12,
          media_type: 'tv',
          name: 'Series',
          first_air_date: '1999-06-01',
          poster_path: null,
          vote_count: 10,
        },
        { ...movie, character: 'Second' },
        { ...movie, character: 'First' },
        { ...movie, id: 13, adult: true },
      ],
    },
  })

  assert.deepEqual(filmography, [
    {
      id: '12',
      mediaType: 'TV_SHOW',
      title: 'Series',
      year: '1999',
      posterUrl: null,
      character: '',
    },
    {
      id: '12',
      mediaType: 'MOVIE',
      title: 'Film',
      year: '2001',
      posterUrl: 'https://image.tmdb.org/t/p/w342/poster.jpg',
      character: 'First / Second',
    },
  ])
})

void test('prefers a localized biography and falls back to English when it is blank', () => {
  const translations = {
    translations: [{ iso_639_1: 'en', data: { biography: 'English' } }],
  }
  assert.equal(mapPersonDetail({ ...person, translations, biography: '  ' }).biography, 'English')
  assert.equal(
    mapPersonDetail({ ...person, translations, biography: 'Перевод' }).biography,
    'Перевод',
  )
})

void test('returns a usable profile without credits, biography or portrait', () => {
  const detail = mapPersonDetail(person)
  assert.equal(detail.id, '31')
  assert.equal(detail.profileUrl, null)
  assert.equal(detail.biography, '')
  assert.deepEqual(detail.filmography, [])
})
