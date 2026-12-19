import type { GameDetail } from '~/modules/media/types/game.types'
import type { MovieDetail } from '~/modules/media/types/movie.types'
import type { TvShowDetail } from '~/modules/media/types/tv-show.types'

export type MediaDetail = MovieDetail | TvShowDetail | GameDetail

export interface OgPreview {
  title: string
  description: string
  imageUrl: string | null
  type: string
}
