import { Controller, Get, Param, Query } from '@nestjs/common'

import { ArtistByIdParamsDto } from './dto/artist-by-id.params'
import { ArtistReleasesQueryDto } from './dto/artist-releases.query'
import { MediaByIdParamsDto } from './dto/media-by-id.params'
import { MediaTypeParamsDto } from './dto/media-search.params'
import { PersonByIdParamsDto } from './dto/person-by-id.params'
import { SearchMediaQueryDto } from './dto/search-media.query'
import { MediaService } from './media.service'
import { ArtistService } from './services/artist.service'
import { PersonService } from './services/person.service'
import { CurrentLanguage } from '~/common/decorators/current-language.decorator'
import { CurrentUser } from '~/common/decorators/current-user.decorator'
import { Public } from '~/common/decorators/public.decorator'
import { PaginationCursor } from '~/common/types/pagination-cursor.types'
import { MediaLanguage } from '~/generated/prisma/enums'

@Controller('media')
export class MediaController {
  constructor(
    private readonly mediaService: MediaService,
    private readonly artistService: ArtistService,
    private readonly personService: PersonService,
  ) {}

  @Public()
  @Get(':mediaType')
  searchMedia(
    @Param() params: MediaTypeParamsDto,
    @Query() query: SearchMediaQueryDto,
    @CurrentLanguage() language: MediaLanguage,
  ) {
    return this.mediaService.searchMedia(params.mediaType, query, language)
  }

  @Public()
  @Get('person/:externalId')
  getPersonById(@Param() params: PersonByIdParamsDto, @CurrentLanguage() language: MediaLanguage) {
    return this.personService.getById(params.externalId, language)
  }

  @Public()
  @Get('artist/:externalId')
  getArtistById(@Param() params: ArtistByIdParamsDto) {
    return this.artistService.getById(params.externalId)
  }

  @Public()
  @Get('artist/:externalId/releases')
  getArtistReleases(@Param() params: ArtistByIdParamsDto, @Query() query: ArtistReleasesQueryDto) {
    return this.artistService.getReleases(params.externalId, Number(query.offset))
  }

  @Public()
  @Get(':mediaType/:externalId')
  getMediaById(@Param() params: MediaByIdParamsDto, @CurrentLanguage() language: MediaLanguage) {
    return this.mediaService.getMediaById(params, language)
  }

  @Public()
  @Get(':mediaType/:externalId/kinopoisk')
  getKinopoiskId(@Param() params: MediaByIdParamsDto) {
    return this.mediaService.getKinopoiskId(params)
  }

  @Get(':mediaType/:externalId/state')
  getMediaState(
    @CurrentUser('userId') userId: string,
    @Param() params: MediaByIdParamsDto,
    @CurrentLanguage() language: MediaLanguage,
  ) {
    return this.mediaService.getMediaState(userId, params, language)
  }

  @Public()
  @Get(':mediaType/:externalId/reviews')
  getMediaReviews(@Param() params: MediaByIdParamsDto, @Query() query?: PaginationCursor) {
    return this.mediaService.getMediaReviews(params, query?.cursor)
  }
}
