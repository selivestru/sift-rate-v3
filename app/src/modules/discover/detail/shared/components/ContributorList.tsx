import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'
import { User } from 'reicon-react'

import type { MusicContributor } from '../types/music-rail.types'

interface ContributorListProps {
  contributors: MusicContributor[]
}

export const ContributorList = ({ contributors }: ContributorListProps) => {
  const content = useIntlayer('artist-detail')
  if (contributors.length === 0) return null

  return (
    <section className="flex flex-col gap-4" aria-labelledby="credits-heading">
      <h2 id="credits-heading" className="text-foreground text-lg font-semibold">
        {content.artists.value}
      </h2>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {contributors.map((contributor, index) => (
          <li key={contributor.id || `${contributor.name}-${index}`} className="min-w-0">
            {/^[A-Za-z0-9]{22}$/.test(contributor.id) ? (
              <Link
                to="/discover/artist/$externalId"
                params={{ externalId: contributor.id }}
                className="bg-card ring-border hover:bg-accent focus-visible:outline-ring flex h-full items-center gap-3 rounded-xl p-2.5 ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <ContributorCardContent contributor={contributor} />
              </Link>
            ) : (
              <div className="bg-card ring-border flex h-full items-center gap-3 rounded-xl p-2.5 ring-1">
                <ContributorCardContent contributor={contributor} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

const ContributorCardContent = ({ contributor }: { contributor: MusicContributor }) => {
  const content = useIntlayer('artist-detail')
  return (
    <>
      {contributor.pictureUrl ? (
        <img
          src={contributor.pictureUrl}
          alt=""
          className="size-11 shrink-0 rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="bg-muted flex size-11 shrink-0 items-center justify-center rounded-full">
          <User className="text-muted-foreground size-5" aria-hidden />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-foreground text-sm font-medium break-words">{contributor.name}</p>
        {contributor.role && (
          <p className="text-muted-foreground text-xs break-words">
            {contributor.role === 'Artist' ? content.artist.value : contributor.role}
          </p>
        )}
      </div>
    </>
  )
}
