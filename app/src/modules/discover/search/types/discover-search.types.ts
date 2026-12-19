import type { MediaType, MediaTypeSlug } from '~/common/constants/media-type'

export interface DiscoverSearchParams {
  slug: MediaTypeSlug
  q: string
  page: number
  pageSize: number
}

export interface DiscoverSearchPageResult<T> {
  results: T[]
  totalResults: number
  totalPages: number
}

export interface MovieSearchItem {
  id: string
  title: string
  year: string
  posterUrl: string | null
  rating: number
  genres: string[]
  overview: string
}

export interface TvSearchItem {
  id: string
  title: string
  year: string
  posterUrl: string | null
  rating: number
  genres: string[]
  overview: string
}

export interface GameSearchItem {
  id: string
  title: string
  year: string
  coverUrl: string | null
  rating: number | null
  genres: string[]
  platforms: string[]
}

export interface DiscoverSearchConfig<T> {
  mediaType: MediaType
  resultsClassName: string
  skeletonCount: number
  pageSize: number
  queryKey: string[]
  queryFn: (params: DiscoverSearchParams) => Promise<DiscoverSearchPageResult<T>>
  Card: React.ComponentType<{ item: T }>
  Skeleton: React.ComponentType
  getItemKey: (item: T) => string
}
