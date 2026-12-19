import { MEDIA_TYPES, type MediaType } from '~/common/constants/media-type'

import { gameSearchConfig } from './game-search.config'
import { movieSearchConfig } from './movie-search.config'
import { tvSearchConfig } from './tv-search.config'

export const discoverSearchConfigs = {
  [MEDIA_TYPES.MOVIE]: movieSearchConfig,
  [MEDIA_TYPES.TV_SHOW]: tvSearchConfig,
  [MEDIA_TYPES.GAME]: gameSearchConfig,
}

export type DiscoverSearchConfigByMediaType = typeof discoverSearchConfigs

export const getDiscoverSearchConfig = <T extends MediaType>(mediaType: T) => {
  return discoverSearchConfigs[mediaType]
}
