import { WINTER_ENABLED, WinterScene } from '~/modules/winter'

import { Header } from './Header'
import { Main } from './Main'

export const Layout = ({ children }: React.PropsWithChildren) => {
  return (
    <div
      data-winter={WINTER_ENABLED || undefined}
      className="flex min-h-dvh flex-col gap-2 px-4 py-2 data-winter:isolate max-md:gap-0 max-md:p-0"
    >
      {WINTER_ENABLED && <WinterScene />}
      <Header winterEnabled={WINTER_ENABLED} />
      <Main>{children}</Main>
    </div>
  )
}
