import { useIntlayer } from 'react-intlayer'

import { MEDIA_TYPES, mediaTypeMeta } from '~/common/constants/media-type'
import { Carousel } from '~/common/ui/Carousel'
import type { Review } from '~/modules/review'

import type { TvSeasonSummary } from '../types/tv-show-detail.types'
import { TvSeasonCard } from './TvSeasonCard'

interface TvShowSeasonsProps {
  seasons: TvSeasonSummary[]
  externalId: string
  seasonReviews: Review[]
  showPosterUrl: string | null
  className?: string
}

export const TvShowSeasons = ({
  seasons,
  externalId,
  seasonReviews,
  showPosterUrl,
  className,
}: TvShowSeasonsProps) => {
  const content = useIntlayer('discover-detail')
  const accent = mediaTypeMeta[MEDIA_TYPES.TV_SHOW].color

  if (seasons.length === 0) {
    return (
      <div className="bg-muted ring-border rounded-2xl px-4 py-10 text-center ring-1">
        <p className="text-foreground text-sm font-medium">{content.noSeasons.value}</p>
        <p className="text-muted-foreground mt-1 text-xs">{content.seasonsUnavailable.value}</p>
      </div>
    )
  }

  return (
    <Carousel
      title={content.seasons.value}
      headingId={'seasons-heading'}
      className={className}
      itemClassName="basis-[32%] sm:basis-[24%] md:basis-1/5"
    >
      {seasons.map((season) => (
        <TvSeasonCard
          key={season.seasonNumber}
          season={season}
          accent={accent}
          externalId={externalId}
          showPosterUrl={showPosterUrl}
          seasonReview={
            seasonReviews.find((review) => review.seasonNumber === season.seasonNumber) ?? null
          }
        />
      ))}
    </Carousel>
  )
}
