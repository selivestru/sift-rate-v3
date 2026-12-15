import { Sidebar } from './Sidebar'

export const Main = ({
  children,
  winterEnabled,
}: React.PropsWithChildren<{ winterEnabled: boolean }>) => {
  return (
    <main className="app-container grid flex-1 grid-cols-[250px_1fr] gap-2 max-md:grid-cols-1 max-md:gap-0">
      <Sidebar winterEnabled={winterEnabled} />
      <div className="winter-main min-w-0">
        <div className="border-border bg-card h-full overflow-hidden rounded-2xl border max-md:rounded-none max-md:border-none">
          {children}
        </div>
      </div>
    </main>
  )
}
