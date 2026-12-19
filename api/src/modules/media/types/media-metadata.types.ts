import { MediaType } from '~/generated/prisma/enums'

export interface MovieMetadata {
  imdbId?: string
}

export interface TvShowMetadata {
  imdbId?: string
}

export type GameMetadata = Record<string, never>

export interface MediaMetadataMap {
  [MediaType.MOVIE]: MovieMetadata
  [MediaType.TV_SHOW]: TvShowMetadata
  [MediaType.GAME]: GameMetadata
}

export type MediaMetadata = MediaMetadataMap[MediaType]

export type MetadataFor<T extends MediaType> = MediaMetadataMap[T]
