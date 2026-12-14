import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'
import { Star } from 'reicon-react'

import ImdbLogo from '~/common/assets/icons/imdb.svg?react'
import { MEDIA_TYPES, mediaTypeMeta } from '~/common/constants/media-type'
import { useAppLocale, useMediaTypeSingularLabel } from '~/common/i18n'
import { Badge } from '~/common/ui/Badge'
import { cn } from '~/common/utils/cn'
import { formatCompactNumber } from '~/common/utils/formatCompactNumber'
import { formatDate } from '~/common/utils/formatDate'
import { formatRuntime } from '~/common/utils/formatRuntime'

import { MediaCoverLightbox, WatchMediaButton } from '../../shared'
import { MediaStateButtons } from '../../shared/components/MediaStateButtons'
import { useKinopoiskId } from '../../shared/hooks/useKinopoiskId'
import type { MovieDetail } from '../types/movie-detail.types'

interface MovieHeroProps {
  movie: MovieDetail
}

export const MovieHero = ({ movie }: MovieHeroProps) => {
  const { kinopoiskId, isLoading: isKinopoiskLoading } = useKinopoiskId({
    mediaType: MEDIA_TYPES.MOVIE,
    externalId: movie.id,
    enabled: true,
  })
  const [overviewExpanded, setOverviewExpanded] = useState(false)
  const { locale } = useAppLocale()
  const shared = useIntlayer('shared')
  const typeLabel = useMediaTypeSingularLabel(MEDIA_TYPES.MOVIE)
  const accent = mediaTypeMeta[MEDIA_TYPES.MOVIE].color
  const MediaTypeIcon = mediaTypeMeta.MOVIE.icon
  const runtime = formatRuntime(movie.runtimeMinutes)
  const showOriginal =
    Boolean(movie.originalTitle) &&
    movie.originalTitle.trim().toLowerCase() !== movie.title.trim().toLowerCase()
  const overviewLong = movie.overview.length > 280

  return (
    <div className="relative overflow-hidden rounded-t-2xl max-md:rounded-t-none">
      {movie.backdropUrl ? (
        <>
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 aspect-[4/3] overflow-hidden sm:aspect-video"
          >
            <img
              src={movie.backdropUrl}
              alt=""
              aria-hidden
              className="size-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
            <div className="from-background absolute inset-x-0 bottom-0 h-24 bg-linear-to-t to-transparent" />
          </div>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: [
                'linear-gradient(100deg, color-mix(in oklab, var(--background) 88%, transparent) 0%, color-mix(in oklab, var(--background) 55%, transparent) 42%, color-mix(in oklab, var(--background) 25%, transparent) 70%)',
                'linear-gradient(180deg, color-mix(in oklab, var(--background) 20%, transparent) 0%, color-mix(in oklab, var(--background) 55%, transparent) 45%, var(--background) 100%)',
              ].join(', '),
            }}
          />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, color-mix(in oklab, ${accent} 18%, var(--background)), var(--background))`,
          }}
        />
      )}

      {movie.imdbRating > 0 && (
        <div className="border-border bg-card z-px absolute top-3 right-3 flex items-center gap-1.5 rounded-full border px-3 py-1.5 shadow-sm backdrop-blur-lg sm:top-4 sm:right-4">
          <Star weight="Filled" className="text-rating size-4 sm:size-4.5" aria-hidden />
          <span className="text-foreground text-sm font-bold tabular-nums sm:text-base">
            {movie.imdbRating.toFixed(1)}
          </span>
          <ImdbLogo className="h-auto w-10" />
          {movie.imdbVoteCount > 0 && (
            <>
              <span className="text-muted-foreground" aria-hidden>
                ·
              </span>
              <span className="text-foreground text-xs font-semibold tabular-nums">
                {formatCompactNumber(movie.imdbVoteCount)}
              </span>
            </>
          )}
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-5 p-5 pt-6 sm:flex-row sm:items-start sm:gap-5 sm:p-6 sm:pt-8">
        <div className="bg-muted ring-border relative aspect-2/3 w-40 shrink-0 overflow-hidden rounded-xl shadow-sm ring-1 sm:w-52">
          <MediaCoverLightbox
            src={movie.posterUrl}
            alt={movie.title}
            priority
            width={500}
            height={750}
            fallback={
              <div className="flex size-full items-center justify-center">
                <MediaTypeIcon className="text-muted-foreground size-10" aria-hidden />
              </div>
            }
          />
        </div>

        <div className="flex flex-1 flex-col gap-2.5">
          <span className="text-xs font-medium tracking-widest uppercase" style={{ color: accent }}>
            {typeLabel}
          </span>

          <div className="flex flex-col gap-1">
            <h1 className="text-foreground text-3xl leading-tight font-bold text-pretty sm:text-4xl">
              {movie.title}
            </h1>
            {showOriginal && (
              <p className="text-muted-foreground text-sm text-pretty italic">
                {movie.originalTitle}
              </p>
            )}
          </div>

          {movie.tagline && (
            <p className="text-muted-foreground text-sm text-pretty italic">
              &ldquo;{movie.tagline}&rdquo;
            </p>
          )}

          <div className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm">
            {movie.year && <span className="tabular-nums">{movie.year}</span>}
            {runtime && (
              <>
                <span className="opacity-40" aria-hidden>
                  ·
                </span>
                <span className="tabular-nums">{runtime}</span>
              </>
            )}
            {movie.status && movie.status !== 'Released' && (
              <>
                <span className="opacity-40" aria-hidden>
                  ·
                </span>
                <span className="text-xs">{movie.status}</span>
              </>
            )}
            {movie.releaseDate && (
              <>
                <span className="opacity-40" aria-hidden>
                  ·
                </span>
                <span className="text-xs">{formatDate(movie.releaseDate, locale)}</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <MediaStateButtons externalId={movie.id} mediaType={MEDIA_TYPES.MOVIE} />
            <WatchMediaButton
              title={locale === 'uk' ? movie.originalTitle : movie.title}
              kinopoiskId={kinopoiskId}
              isLoading={isKinopoiskLoading}
            />
          </div>

          {movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {movie.genres.map((genre) => (
                <Badge key={genre}>{genre}</Badge>
              ))}
            </div>
          )}

          {movie.overview && (
            <div className="pt-0.5">
              <p
                className={cn(
                  'text-sm leading-relaxed text-pretty text-muted-foreground',
                  !overviewExpanded && overviewLong && 'line-clamp-4',
                )}
              >
                {movie.overview}
              </p>
              {overviewLong && !overviewExpanded && (
                <button
                  type="button"
                  onClick={() => setOverviewExpanded(true)}
                  className="text-foreground mt-1 cursor-pointer text-xs font-medium underline-offset-2 hover:underline"
                >
                  {shared.showMore}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
