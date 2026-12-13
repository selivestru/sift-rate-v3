import { useInfiniteQuery, useSuspenseQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'
import { User } from 'reicon-react'

import { api } from '~/common/api'
import { mediaTypeMeta } from '~/common/constants/media-type'
import { Button } from '~/common/ui/Button'
import { Skeleton } from '~/common/ui/Skeleton'

import { MediaCoverLightbox, MediaDetailBoundary, TrackRail } from '../../shared'
import type { MusicAlbumRailItem, MusicTrackRailItem } from '../../shared'

interface ArtistDetail {
  id: string
  name: string
  pictureUrl: string | null
  spotifyUrl: string | null
  tracks: MusicTrackRailItem[]
}

interface ReleasesPage {
  items: MusicAlbumRailItem[]
  nextOffset: number | null
}

export const ArtistDetailPage = ({ externalId }: { externalId: string }) => {
  const content = useIntlayer('artist-detail')
  const shared = useIntlayer('shared')

  return (
    <MediaDetailBoundary
      fallback={<ArtistSkeleton />}
      notFound={
        <ArtistMessage
          title={content.notFound.value}
          description={content.notFoundDescription.value}
        />
      }
      renderError={(retry) => (
        <ArtistMessage title={content.error.value}>
          <Button variant="secondary" onClick={retry}>
            {shared.retry.value}
          </Button>
        </ArtistMessage>
      )}
    >
      <ArtistContent externalId={externalId} />
    </MediaDetailBoundary>
  )
}

const ArtistMessage = ({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) => {
  const content = useIntlayer('artist-detail')
  return (
    <div className="mx-auto flex max-w-md flex-col items-start gap-4 p-6">
      <h1 className="text-xl font-semibold">{title}</h1>
      {description && <p className="text-muted-foreground text-sm">{description}</p>}
      <div className="flex flex-wrap gap-2">
        {children}
        <Button variant="outline" render={<Link to="/discover" />}>
          {content.back.value}
        </Button>
      </div>
    </div>
  )
}

const ArtistSkeleton = () => {
  const content = useIntlayer('artist-detail')
  return (
    <div className="space-y-10 p-5 sm:p-8" role="status" aria-label={content.loading.value}>
      <div className="flex flex-col gap-6 sm:flex-row">
        <Skeleton className="aspect-square w-40 rounded-xl sm:w-52" />
        <div className="flex flex-1 flex-col gap-4 pt-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-10 w-36" />
        </div>
      </div>
      <Skeleton className="h-7 w-40" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="aspect-square rounded-xl" />
        ))}
      </div>
    </div>
  )
}

const ArtistContent = ({ externalId }: { externalId: string }) => {
  const content = useIntlayer('artist-detail')
  const { data: artist } = useSuspenseQuery({
    queryKey: ['discover', 'detail', 'artist', externalId],
    queryFn: () => api.get<ArtistDetail>(`media/artist/${externalId}`).json(),
  })
  return (
    <div className="space-y-10 p-4 pb-10 sm:p-6 sm:pb-12 lg:p-8">
      <section className="flex flex-col gap-6 sm:flex-row sm:gap-8" aria-labelledby="artist-name">
        <div className="bg-muted ring-border aspect-square w-40 shrink-0 overflow-hidden rounded-xl ring-1 sm:w-52 lg:w-60">
          <MediaCoverLightbox
            src={artist.pictureUrl}
            alt={artist.name}
            priority
            fallback={
              <div className="flex size-full items-center justify-center">
                <User className="text-muted-foreground size-12" aria-hidden />
              </div>
            }
          />
        </div>
        <div className="min-w-0 sm:pt-2">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            {content.artist.value}
          </p>
          <h1
            id="artist-name"
            className="mt-2 text-3xl font-semibold tracking-tight break-words sm:text-4xl"
          >
            {artist.name}
          </h1>
          {artist.spotifyUrl && (
            <div className="mt-6">
              <Button
                variant="secondary"
                render={<a href={artist.spotifyUrl} target="_blank" rel="noopener noreferrer" />}
              >
                {content.openInSpotify.value}
              </Button>
            </div>
          )}
        </div>
      </section>
      <TrackRail title={content.tracks.value} items={artist.tracks} />
      <ArtistReleases externalId={externalId} />
    </div>
  )
}

const ArtistReleases = ({ externalId }: { externalId: string }) => {
  const content = useIntlayer('artist-detail')
  const shared = useIntlayer('shared')
  const AlbumIcon = mediaTypeMeta.ALBUM.icon
  const query = useInfiniteQuery({
    queryKey: ['discover', 'detail', 'artist', externalId, 'releases'],
    queryFn: ({ pageParam }) =>
      api
        .get<ReleasesPage>(`media/artist/${externalId}/releases`, {
          searchParams: { offset: pageParam },
        })
        .json(),
    initialPageParam: 0,
    getNextPageParam: (page) => page.nextOffset ?? undefined,
  })
  const releases = Array.from(
    new Map(
      query.data?.pages.flatMap((page) => page.items).map((item) => [item.id, item]) ?? [],
    ).values(),
  )

  return (
    <section aria-labelledby="releases-heading">
      <h2 id="releases-heading" className="border-border border-b pb-4 text-xl font-semibold">
        {content.releases.value}
      </h2>
      {query.isPending && (
        <div
          className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6"
          role="status"
          aria-label={content.loadingReleases.value}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="aspect-square rounded-xl" />
          ))}
        </div>
      )}
      {query.isError && (
        <div className="flex flex-wrap items-center gap-3 py-6" role="alert">
          <p className="text-muted-foreground text-sm">{content.releasesError.value}</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => (query.isFetchNextPageError ? query.fetchNextPage() : query.refetch())}
          >
            {shared.retry.value}
          </Button>
        </div>
      )}
      {query.isSuccess && releases.length === 0 && (
        <p className="text-muted-foreground py-8 text-sm">{content.noReleases.value}</p>
      )}
      {releases.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 min-[480px]:grid-cols-3 sm:gap-x-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {releases.map((release) => (
            <li key={release.id} className="min-w-0">
              <Link
                to="/discover/album/$externalId"
                params={{ externalId: release.id }}
                className="group focus-visible:outline-ring block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="bg-muted ring-border aspect-square overflow-hidden rounded-xl ring-1">
                  {release.coverUrl ? (
                    <img
                      src={release.coverUrl}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-opacity duration-200 group-hover:opacity-80"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <AlbumIcon className="text-muted-foreground size-8" aria-hidden />
                    </div>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-snug font-medium group-hover:underline">
                  {release.title}
                </p>
                {release.releaseDate && (
                  <p className="text-muted-foreground mt-1 text-xs tabular-nums">
                    {release.releaseDate.slice(0, 4)}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {query.hasNextPage && !query.isError && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="secondary"
            isLoading={query.isFetchingNextPage}
            onClick={() => query.fetchNextPage()}
          >
            {content.showMore.value}
          </Button>
        </div>
      )}
    </section>
  )
}
