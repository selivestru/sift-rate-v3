import { createFileRoute } from '@tanstack/react-router'

import { PersonDetailPage } from '~/modules/discover'

export const Route = createFileRoute('/_app/discover/person/$externalId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { externalId } = Route.useParams()
  return <PersonDetailPage key={externalId} externalId={externalId} />
}
