import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { Carousel } from '~/common/ui/Carousel'

import type { MediaPerson } from '../types/media-person.types'
import { PersonCard } from './PersonCard'

interface PersonCarouselProps {
  people: MediaPerson[]
  title?: string
  titleId?: string
  subtitleKey?: 'character' | 'job'
  className?: string
}

export const PersonCarousel = ({
  people,
  title,
  titleId,
  subtitleKey = 'character',
  className,
}: PersonCarouselProps) => {
  const content = useIntlayer('discover-detail')
  const resolvedTitle = title ?? content.cast.value
  if (people.length === 0) return null

  return (
    <Carousel
      title={resolvedTitle}
      headingId={titleId}
      className={className}
      itemClassName="basis-[30%] sm:basis-1/4 md:basis-1/5"
    >
      {people.map((person) => (
        <Link
          key={`${person.id}-${person.character ?? person.job ?? ''}`}
          to="/discover/person/$externalId"
          params={{ externalId: person.id }}
          className="focus-visible:outline-ring block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <PersonCard
            name={person.name}
            profileUrl={person.profileUrl}
            subtitle={subtitleKey === 'character' ? person.character : person.job}
          />
        </Link>
      ))}
    </Carousel>
  )
}
