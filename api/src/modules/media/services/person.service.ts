import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import type { PersonDetail, TmdbPersonDetailRaw } from '../types/person.types'
import { buildDetailCacheKey, DETAIL_CACHE_TTL_SECONDS } from '../utils/media-cache-policy'
import { toTmdbLanguage } from '../utils/media-localization'
import { mapPersonDetail } from '../utils/person-detail'
import { MediaCacheService } from './media-cache.service'
import ky, { HTTPError } from 'ky'
import type { EnvConfig } from '~/app/config/env.config'
import { MediaLanguage } from '~/generated/prisma/enums'

@Injectable()
export class PersonService {
  constructor(
    private readonly config: ConfigService<EnvConfig, true>,
    private readonly cache: MediaCacheService,
  ) {}

  async getById(id: string, language: MediaLanguage): Promise<PersonDetail> {
    const cacheKey = buildDetailCacheKey('person', id, language)
    const cached = await this.cache.get<PersonDetail>(cacheKey)
    if (cached) return cached

    let raw: TmdbPersonDetailRaw
    try {
      raw = await ky
        .get(`https://api.themoviedb.org/3/person/${id}`, {
          searchParams: {
            api_key: this.config.get('TMDB_API_KEY', { infer: true }),
            language: toTmdbLanguage(language),
            append_to_response:
              language === MediaLanguage.EN ? 'combined_credits' : 'combined_credits,translations',
          },
        })
        .json<TmdbPersonDetailRaw>()
    } catch (error) {
      if (error instanceof HTTPError && error.response.status === 404) {
        throw new NotFoundException('Person not found')
      }
      throw new BadGatewayException('Unable to load person from TMDB')
    }

    const result = mapPersonDetail(raw)
    if (raw.combined_credits?.cast) {
      await this.cache.set(cacheKey, result, DETAIL_CACHE_TTL_SECONDS.standard)
    }
    return result
  }
}
