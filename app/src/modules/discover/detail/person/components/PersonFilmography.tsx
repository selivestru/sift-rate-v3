import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'
import { Film, SortAsc, SortDesc } from 'reicon-react'

import { Button } from '~/common/ui/Button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/common/ui/Select'

import type { PersonCredit } from '../types/person-detail.types'

const PAGE_SIZE = 24

export const PersonFilmography = ({ filmography }: { filmography: PersonCredit[] }) => {
  const content = useIntlayer('person-detail')
  const [filter, setFilter] = useState<'ALL' | 'MOVIE' | 'TV_SHOW'>('ALL')
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const credits = filmography
    .filter((credit) => filter === 'ALL' || credit.mediaType === filter)
    .sort((a, b) => {
      const aYear = /^\d{4}$/.test(a.year) ? Number(a.year) : 0
      const bYear = /^\d{4}$/.test(b.year) ? Number(b.year) : 0
      if (!aYear || !bYear) return Number(Boolean(bYear)) - Number(Boolean(aYear))
      return sort === 'newest' ? bYear - aYear : aYear - bYear
    })
  const filters = [
    { value: 'ALL' as const, label: content.all.value },
    { value: 'MOVIE' as const, label: content.movies.value },
    { value: 'TV_SHOW' as const, label: content.shows.value },
  ]

  return (
    <section aria-labelledby="filmography-heading">
      <div className="border-border flex flex-col gap-4 border-b pb-4">
        <h2 id="filmography-heading" className="text-xl font-semibold">
          {content.filmography.value}
          <span className="text-muted-foreground ml-2 text-sm font-normal tabular-nums">
            ({credits.length})
          </span>
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label={content.filmography.value}>
            {filters.map((item) => (
              <Button
                key={item.value}
                size="sm"
                variant={filter === item.value ? 'secondary' : 'ghost'}
                aria-pressed={filter === item.value}
                onClick={() => {
                  setFilter(item.value)
                  setVisible(PAGE_SIZE)
                }}
              >
                {item.label}
              </Button>
            ))}
          </div>
          <Select
            value={sort}
            onValueChange={(next) => {
              if (next === 'newest' || next === 'oldest') {
                setSort(next)
                setVisible(PAGE_SIZE)
              }
            }}
            items={[
              { value: 'newest', label: content.newest.value },
              { value: 'oldest', label: content.oldest.value },
            ]}
          >
            <SelectTrigger size="sm" className="w-auto" aria-label={content.sort.value}>
              <SelectValue>
                {(selected: 'newest' | 'oldest') => (
                  <span className="inline-flex items-center gap-1.5">
                    {selected === 'oldest' ? <SortAsc /> : <SortDesc />}
                    {selected === 'oldest' ? content.oldest.value : content.newest.value}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} align="end">
              <SelectItem value="newest">
                <span className="inline-flex items-center gap-2">
                  <SortDesc />
                  {content.newest.value}
                </span>
              </SelectItem>
              <SelectItem value="oldest">
                <span className="inline-flex items-center gap-2">
                  <SortAsc />
                  {content.oldest.value}
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {credits.length === 0 && (
        <p className="text-muted-foreground py-8 text-sm">{content.noCredits.value}</p>
      )}
      <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 min-[480px]:grid-cols-3 sm:gap-x-4 md:grid-cols-4">
        {credits.slice(0, visible).map((credit) => (
          <li key={`${credit.mediaType}-${credit.id}`} className="min-w-0">
            <Link
              to={
                credit.mediaType === 'MOVIE'
                  ? '/discover/movie/$externalId'
                  : '/discover/tv_show/$externalId'
              }
              params={{ externalId: credit.id }}
              className="group focus-visible:outline-ring block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="bg-muted ring-border aspect-2/3 overflow-hidden rounded-xl ring-1">
                {credit.posterUrl ? (
                  <img
                    src={credit.posterUrl}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-opacity duration-200 group-hover:opacity-80"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <Film className="text-muted-foreground size-8" aria-hidden />
                  </div>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-snug font-medium group-hover:underline">
                {credit.title}
              </p>
              {(credit.year || filter === 'ALL') && (
                <p className="text-muted-foreground mt-1 text-xs tabular-nums">
                  {filter === 'ALL' &&
                    (credit.mediaType === 'MOVIE' ? content.movie.value : content.show.value)}
                  {filter === 'ALL' && credit.year && ' · '}
                  {credit.year}
                </p>
              )}
              {credit.character && (
                <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-snug">
                  {credit.character}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {visible < credits.length && (
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" onClick={() => setVisible(visible + PAGE_SIZE)}>
            {content.showMore.value}
          </Button>
        </div>
      )}
    </section>
  )
}
