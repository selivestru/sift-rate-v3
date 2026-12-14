import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { GoogleAuthButton, useAuthStore } from '~/modules/auth'
import { WinterHat, WinterHeader } from '~/modules/winter'

import { LocaleSwitcher } from './LocaleSwitcher'
import { NavDrawer } from './NavDrawer'
import { Profile } from './Profile'

export const Header = ({ winterEnabled }: { winterEnabled: boolean }) => {
  const user = useAuthStore((state) => state.user)
  const isLoading = useAuthStore((state) => state.isLoading)
  const shared = useIntlayer('shared')

  return (
    <header className="border-border bg-card app-container sticky top-2 z-20 flex h-(--header-height) items-center rounded-2xl border max-md:top-0 max-md:rounded-none max-md:border-x-transparent">
      <div className="flex h-full w-full items-center justify-between gap-3 px-4 max-[420px]:gap-1.5 max-[420px]:px-2 max-[340px]:gap-1 max-md:justify-start">
        <NavDrawer />
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight max-[420px]:gap-1 max-[420px]:text-lg max-md:mr-auto"
        >
          <span className="relative size-10 shrink-0">
            <img src="/logo.png" alt="SiftRate" className="size-10" />
            {winterEnabled && <WinterHat />}
          </span>
          <span className={!user ? 'max-[380px]:hidden' : undefined}>SiftRate</span>
        </Link>
        {winterEnabled && <WinterHeader />}
        <div className="flex shrink-0 items-center gap-3 max-[420px]:gap-1.5 max-[340px]:gap-1">
          <LocaleSwitcher />
          {user && <Profile />}
          {!user && !isLoading && (
            <GoogleAuthButton size="sm" fullWidth={false} label={shared.signIn.value} />
          )}
        </div>
      </div>
    </header>
  )
}
