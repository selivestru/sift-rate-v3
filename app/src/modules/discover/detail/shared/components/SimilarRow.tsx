import { useIntlayer } from 'react-intlayer'

import { MEDIA_TYPES } from '~/common/constants/media-type'
import { Carousel } from '~/common/ui/Carousel'

import type { MediaSimilarItem, SimilarMediaType } from '../types/media-detail.types'
import { SimilarPosterCard } from './SimilarPosterCard'

interface SimilarRowProps {
  items: MediaSimilarItem[]
  title?: string
  mediaType?: SimilarMediaType
  className?: string
}

export const SimilarRow = ({
  items,
  title,
  mediaType = MEDIA_TYPES.MOVIE,
  className,
}: SimilarRowProps) => {
  const content = useIntlayer('shared')
  const resolvedTitle = title ?? content.youMightAlsoLike.value
  if (items.length === 0) return null

  return (
    <Carousel
      title={resolvedTitle}
      className={className}
      itemClassName="basis-[38%] sm:basis-[28%] md:basis-1/4"
    >
      {items.map((item) => (
        <SimilarPosterCard key={item.id} item={item} mediaType={mediaType} />
      ))}
    </Carousel>
  )
}
