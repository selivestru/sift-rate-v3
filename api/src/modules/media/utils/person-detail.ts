import type {
  PersonCredit,
  PersonDetail,
  TmdbPersonCreditRaw,
  TmdbPersonDetailRaw,
} from '../types/person.types'
import { MediaType } from '~/generated/prisma/enums'

const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p'

const mapFilmography = (cast: TmdbPersonCreditRaw[]): PersonCredit[] => {
  const works = new Map<string, { credit: TmdbPersonCreditRaw; characters: Set<string> }>()

  for (const credit of cast) {
    if (credit.adult || (credit.media_type !== 'movie' && credit.media_type !== 'tv')) continue

    const key = `${credit.media_type}:${credit.id}`
    const work = works.get(key) ?? { credit, characters: new Set<string>() }
    const character = credit.character?.trim()
    if (character) work.characters.add(character)
    works.set(key, work)
  }

  return [...works.values()]
    .sort((a, b) => b.credit.vote_count - a.credit.vote_count)
    .map(({ credit, characters }) => {
      const isMovie = credit.media_type === 'movie'
      const date = isMovie ? credit.release_date : credit.first_air_date
      const title = isMovie
        ? credit.title || credit.original_title
        : credit.name || credit.original_name

      return {
        id: String(credit.id),
        mediaType: isMovie ? MediaType.MOVIE : MediaType.TV_SHOW,
        title: title ?? '',
        year: date?.slice(0, 4) ?? '',
        posterUrl: credit.poster_path ? `${TMDB_IMAGE_URL}/w342${credit.poster_path}` : null,
        character: [...characters].join(' / '),
      }
    })
}

export const mapPersonDetail = (raw: TmdbPersonDetailRaw): PersonDetail => {
  const biography =
    raw.biography?.trim() ||
    raw.translations?.translations
      ?.find((translation) => translation.iso_639_1 === 'en' && translation.data.biography?.trim())
      ?.data.biography?.trim()

  return {
    id: String(raw.id),
    name: raw.name,
    profileUrl: raw.profile_path ? `${TMDB_IMAGE_URL}/h632${raw.profile_path}` : null,
    birthday: raw.birthday || null,
    deathday: raw.deathday || null,
    placeOfBirth: raw.place_of_birth?.trim() || null,
    biography: biography || '',
    filmography: mapFilmography(raw.combined_credits?.cast ?? []),
  }
}
