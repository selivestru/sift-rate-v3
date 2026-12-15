import { useMemo } from 'react'

import { isWinterDate, WinterScene } from '~/modules/winter'

import { Header } from './Header'
import { Main } from './Main'

export const Layout = ({ children }: React.PropsWithChildren) => {
  const winterEnabled = useMemo(() => isWinterDate(new Date()), [])

  return (
    <div
      data-winter={winterEnabled || undefined}
      className="flex min-h-dvh flex-col gap-2 px-4 py-2 data-winter:isolate max-md:gap-0 max-md:p-0"
    >
      {winterEnabled && <WinterScene />}
      <Header winterEnabled={winterEnabled} />
      <Main winterEnabled={winterEnabled}>{children}</Main>
    </div>
  )
}
