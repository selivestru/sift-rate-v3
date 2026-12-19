import { CalendarCheck, Compass, Home, Library, Star, type IconComponent } from 'reicon-react'

import type { FileRoutesByTo } from '~/app/routeTree.gen'
import type { User } from '~/modules/auth'

import { mediaTypeMeta, mediaTypeToSlug, type MediaTypeSlug } from './media-type'

export interface NavItemConfig {
  to: keyof FileRoutesByTo
  label: string
  icon: IconComponent
  description: string
  color?: string
  motif?: string
  show?: (user: User | null) => boolean
  params?: { mediaType: MediaTypeSlug }
  children?: NavItemConfig[]
}

export const navItems: NavItemConfig[] = [
  {
    to: '/',
    label: 'Home',
    icon: Home,
    description: 'Your activity feed',
  },
  {
    to: '/discover',
    label: 'Discover',
    icon: Compass,
    description: 'Find media to archive',
    children: [
      {
        to: '/discover/movie',
        params: { mediaType: mediaTypeToSlug.MOVIE },
        label: mediaTypeMeta.MOVIE.label,
        icon: mediaTypeMeta.MOVIE.icon,
        description: 'Films to watch and archive',
      },
      {
        to: '/discover/tv_show',
        params: { mediaType: mediaTypeToSlug.TV_SHOW },
        label: mediaTypeMeta.TV_SHOW.label,
        icon: mediaTypeMeta.TV_SHOW.icon,
        description: 'Series and seasons',
      },
      {
        to: '/discover/game',
        params: { mediaType: mediaTypeToSlug.GAME },
        label: mediaTypeMeta.GAME.label,
        icon: mediaTypeMeta.GAME.icon,
        description: 'Playthroughs ahead',
      },
    ],
  },
  {
    to: '/library',
    label: 'Library',
    icon: Library,
    description: 'Your media library',
    show: (user) => !!user,
    children: [
      {
        to: '/library/reviews',
        label: 'Reviews',
        icon: Star,
        description: 'Everything you have scored and reviewed',
        color: '#F59E0B',
        show: (user) => !!user,
      },
      {
        to: '/library/planned',
        label: 'Planned',
        icon: CalendarCheck,
        description: 'What you mean to watch or play next',
        color: '#10B981',
        show: (user) => !!user,
      },
    ],
  },
]

export const getNavItem = (to: keyof FileRoutesByTo): NavItemConfig | undefined => {
  for (const item of navItems) {
    if (item.to === to) return item
    if (item.children) {
      for (const child of item.children) {
        if (child.to === to) return child
      }
    }
  }
}

export const requireNavItem = (to: keyof FileRoutesByTo): NavItemConfig => {
  const item = getNavItem(to)
  if (!item) {
    throw new Error(`Nav item not found for route: ${to}`)
  }
  return item
}

export const discoverNav = requireNavItem('/discover')
export const libraryNav = requireNavItem('/library')
export const discoverChildren = discoverNav.children ?? []
export const libraryChildren = libraryNav.children ?? []

export const reviewsNavItem = requireNavItem('/library/reviews')
export const plannedNavItem = requireNavItem('/library/planned')
