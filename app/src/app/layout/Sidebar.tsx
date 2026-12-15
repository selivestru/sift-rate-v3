import { useLocation } from '@tanstack/react-router'

import { SettingsBackLink, SettingsNav } from '~/modules/settings'
import { ChristmasTree } from '~/modules/winter'

import { Navigation } from './Navigation'

export const Sidebar = ({ winterEnabled }: { winterEnabled: boolean }) => {
  const pathname = useLocation({ select: (location) => location.pathname })
  const isSettings = pathname.startsWith('/settings')

  return (
    <div className="winter-sidebar-frame sticky top-[calc(var(--header-height)+16px)] h-[calc(100dvh-var(--header-height)-24px)] self-start max-md:hidden">
      <aside className="winter-sidebar border-border bg-card h-full overflow-y-auto rounded-2xl border p-3">
        <div className="flex flex-col gap-1">
          {isSettings ? (
            <>
              <SettingsBackLink />
              <div className="bg-border my-2 h-px w-full" />
              <SettingsNav />
            </>
          ) : (
            <Navigation />
          )}
        </div>
        {winterEnabled && <ChristmasTree />}
      </aside>
    </div>
  )
}
