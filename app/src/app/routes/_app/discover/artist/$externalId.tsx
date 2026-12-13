import { createFileRoute, notFound } from '@tanstack/react-router'

import { ArtistDetailPage } from '~/modules/discover'

export const Route = createFileRoute('/_app/discover/artist/$externalId')({
  beforeLoad: ({ params }) => {
    if (!/^[A-Za-z0-9]{22}$/.test(params.externalId)) throw notFound()
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { externalId } = Route.useParams()
  return <ArtistDetailPage key={externalId} externalId={externalId} />
}
