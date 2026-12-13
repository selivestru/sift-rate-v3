import { Link } from '@tanstack/react-router'

import { mediaTypeMeta } from '~/common/constants/media-type'
import { Carousel } from '~/common/ui/Carousel'
import { formatDuration } from '~/common/utils/formatDuration'

import type { MusicTrackRailItem } from '../types/music-rail.types'

interface TrackRailProps {
  title: string
  items: MusicTrackRailItem[]
  className?: string
}

export const TrackRail = ({ title, items, className }: TrackRailProps) => {
  const MediaTypeIcon = mediaTypeMeta.TRACK.icon

  if (items.length === 0) return null

  return (
    <Carousel
      title={title}
      className={className}
      itemClassName="basis-[42%] sm:basis-[30%] md:basis-1/4"
    >
      {items.map((item) => (
        <Link
          key={item.id}
          to="/discover/track/$externalId"
          params={{ externalId: item.id }}
          className="group flex h-full w-full flex-col gap-2 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
        >
          <div className="bg-muted ring-border relative aspect-square w-full shrink-0 overflow-hidden rounded-xl ring-1">
            {item.coverUrl ? (
              <img
                src={item.coverUrl}
                alt={item.title}
                className="size-full object-cover"
                loading="lazy"
                width={300}
                height={300}
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <MediaTypeIcon className="text-muted-foreground size-8 opacity-60" aria-hidden />
              </div>
            )}
          </div>
          <div className="px-0.5">
            <p className="text-foreground line-clamp-2 text-sm leading-snug font-medium">
              {item.title}
            </p>
            <p className="text-muted-foreground mt-0.5 h-[1.03125rem] truncate text-xs">
              {item.artistName}
              {item.duration > 0 ? ` · ${formatDuration(item.duration)}` : null}
            </p>
          </div>
        </Link>
      ))}
    </Carousel>
  )
}
