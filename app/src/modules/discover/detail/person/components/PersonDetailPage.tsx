import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'
import { User } from 'reicon-react'

import { useAppLocale } from '~/common/i18n'
import { Button } from '~/common/ui/Button'
import { Skeleton } from '~/common/ui/Skeleton'

import { MediaCoverLightbox, MediaDetailBoundary } from '../../shared'
import { usePersonDetailQuery } from '../hooks/usePersonDetailQuery'
import type { PersonDetail } from '../types/person-detail.types'
import { PersonFilmography } from './PersonFilmography'

export const PersonDetailPage = ({ externalId }: { externalId: string }) => {
  const content = useIntlayer('person-detail')
  const shared = useIntlayer('shared')
  const notFound = (
    <PersonMessage title={content.notFound.value} description={content.notFoundDescription.value} />
  )

  if (!/^[1-9]\d{0,9}$/.test(externalId)) return notFound

  return (
    <MediaDetailBoundary
      fallback={<PersonSkeleton />}
      notFound={notFound}
      renderError={(retry) => (
        <PersonMessage title={content.error.value}>
          <Button variant="secondary" onClick={retry}>
            {shared.retry.value}
          </Button>
        </PersonMessage>
      )}
    >
      <PersonContent externalId={externalId} />
    </MediaDetailBoundary>
  )
}

const PersonMessage = ({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) => {
  const content = useIntlayer('person-detail')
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

const PersonSkeleton = () => {
  const content = useIntlayer('person-detail')
  return (
    <div className="space-y-10 p-5 sm:p-8" role="status" aria-label={content.loading.value}>
      <div className="flex items-start gap-4 sm:gap-6">
        <Skeleton className="aspect-2/3 w-28 shrink-0 rounded-xl sm:w-40" />
        <div className="flex flex-1 flex-col gap-4 pt-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
      <Skeleton className="h-7 w-40" />
      <div className="grid grid-cols-2 gap-4 min-[480px]:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="aspect-2/3 rounded-xl" />
        ))}
      </div>
    </div>
  )
}

const PersonContent = ({ externalId }: { externalId: string }) => {
  const { data } = usePersonDetailQuery(externalId)
  return <PersonView key={data.id} person={data} />
}

const PersonView = ({ person }: { person: PersonDetail }) => {
  const content = useIntlayer('person-detail')
  const { locale } = useAppLocale()
  const [expanded, setExpanded] = useState(false)
  const biography = person.biography.trim()
  const longBiography = biography.length > 500
  const formatDate = (date: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(`${date}T00:00:00Z`),
    )
  const facts = [
    { label: content.born.value, value: person.birthday && formatDate(person.birthday) },
    { label: content.died.value, value: person.deathday && formatDate(person.deathday) },
    { label: content.birthplace.value, value: person.placeOfBirth },
  ].filter((fact) => fact.value)

  return (
    <div className="space-y-10 p-4 pb-10 sm:p-6 sm:pb-12 lg:p-8">
      <section className="flex items-start gap-4 sm:gap-6" aria-labelledby="person-name">
        <div className="bg-muted ring-border aspect-2/3 w-28 shrink-0 self-start overflow-hidden rounded-xl ring-1 sm:w-40">
          <MediaCoverLightbox
            src={person.profileUrl}
            alt={person.name}
            priority
            fallback={
              <div className="flex size-full items-center justify-center">
                <User className="text-muted-foreground size-12" aria-hidden />
              </div>
            }
          />
        </div>
        <div className="min-w-0 flex-1 sm:pt-2">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            {content.person.value}
          </p>
          <h1 id="person-name" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {person.name}
          </h1>
          {facts.length > 0 && (
            <dl className="border-border mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t pt-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-muted-foreground text-xs">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section aria-labelledby="biography-heading">
        <h2 id="biography-heading" className="text-base font-semibold">
          {content.biography.value}
        </h2>
        <p
          id="person-biography"
          className="text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-line"
        >
          {biography
            ? longBiography && !expanded
              ? `${biography.slice(0, 500).trimEnd()}…`
              : biography
            : content.noBiography.value}
        </p>
        {longBiography && !expanded && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 -ml-3"
            aria-expanded={expanded}
            aria-controls="person-biography"
            onClick={() => setExpanded(true)}
          >
            {content.readMore.value}
          </Button>
        )}
      </section>

      <PersonFilmography filmography={person.filmography} />
    </div>
  )
}
