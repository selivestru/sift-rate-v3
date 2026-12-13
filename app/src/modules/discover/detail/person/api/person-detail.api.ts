import { api } from '~/common/api'

import type { PersonDetail } from '../types/person-detail.types'

export const personDetailApi = {
  getPerson: (id: string) => api.get<PersonDetail>(`media/person/${id}`).json(),
}
