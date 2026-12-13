import type { MediaType } from '~/generated/prisma/enums'

export interface PersonCredit {
  id: string
  mediaType: typeof MediaType.MOVIE | typeof MediaType.TV_SHOW
  title: string
  year: string
  posterUrl: string | null
  character: string
}

export interface PersonDetail {
  id: string
  name: string
  profileUrl: string | null
  birthday: string | null
  deathday: string | null
  placeOfBirth: string | null
  biography: string
  filmography: PersonCredit[]
}

export interface TmdbPersonCreditRaw {
  id: number
  media_type: 'movie' | 'tv'
  title?: string
  original_title?: string
  name?: string
  original_name?: string
  release_date?: string
  first_air_date?: string
  poster_path: string | null
  character?: string
  vote_count: number
  adult?: boolean
}

export interface TmdbPersonDetailRaw {
  id: number
  name: string
  profile_path: string | null
  birthday: string | null
  deathday: string | null
  place_of_birth: string | null
  biography: string
  combined_credits?: { cast: TmdbPersonCreditRaw[] }
  translations?: {
    translations: { iso_639_1: string; data: { biography?: string } }[]
  }
}
