import { useSuspenseQuery } from '@tanstack/react-query'

import { useAppLocale } from '~/common/i18n'

import { personDetailApi } from '../api/person-detail.api'

export const usePersonDetailQuery = (externalId: string) => {
  const { locale } = useAppLocale()

  return useSuspenseQuery({
    queryKey: ['discover', 'detail', 'person', locale, externalId],
    queryFn: () => personDetailApi.getPerson(externalId),
  })
}
