import { useIntlayer } from 'react-intlayer'

import { Spinner } from '~/common/ui/Spinner'
import { cn } from '~/common/utils/cn'

import { useReviewList } from '../hooks/useReviewList'
import { groupReviewsByMedia } from '../utils/group-reviews'
import { ReviewCard } from './ReviewCard'
import { ReviewListEmpty } from './ReviewListEmpty'
import { ReviewListFilters } from './ReviewListFilters'
import { ReviewListHero } from './ReviewListHero'
import { ReviewListSkeleton } from './ReviewListSkeleton'

export const ReviewList = () => {
  const content = useIntlayer('review-list')
  const {
    query,
    setQuery,
    mediaType,
    setMediaType,
    rating,
    setRating,
    sort,
    setSort,
    date,
    setDate,
    reviews,
    stats,
    isStatsLoading,
    hasActiveFilters,
    isInitialLoading,
    isError,
    isListFetching,
    isFetchingNextPage,
    loadMoreRef,
  } = useReviewList()

  return (
    <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-6">
      <ReviewListHero totalResults={stats?.total ?? 0} isLoading={isStatsLoading} />

      <ReviewListFilters
        query={query}
        onQueryChange={setQuery}
        mediaType={mediaType}
        onMediaTypeChange={setMediaType}
        rating={rating}
        onRatingChange={setRating}
        sort={sort}
        onSortChange={setSort}
        year={date.year}
        month={date.month}
        onDateChange={setDate}
        stats={stats}
      />

      {isInitialLoading && <ReviewListSkeleton />}

      {isError && !isInitialLoading && (
        <p role="alert" className="text-destructive py-10 text-center text-sm">
          {content.couldNotLoadReviews.value}
        </p>
      )}

      {!isInitialLoading && !isError && reviews.length === 0 && (
        <ReviewListEmpty variant={hasActiveFilters ? 'search' : 'archive'} />
      )}

      {!isInitialLoading && !isError && reviews.length > 0 && (
        <div
          className={cn(
            'flex flex-col gap-3 transition-opacity duration-300',
            isListFetching && 'opacity-70',
          )}
        >
          {groupReviewsByMedia(reviews).map((group) => (
            <div key={group.item.id} className="winter-review rounded-xl">
              <ReviewCard review={group.item} seasonReviews={group.seasonReviews} />
            </div>
          ))}
        </div>
      )}

      <div ref={loadMoreRef} className={cn(isFetchingNextPage && 'py-5 text-center')}>
        {isFetchingNextPage && <Spinner className="inline-flex size-10" />}
      </div>
    </div>
  )
}
