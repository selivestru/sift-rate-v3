import { Global, Module } from '@nestjs/common'

import { MediaController } from './media.controller'
import { MediaService } from './media.service'
import { GameService } from './services/game.service'
import { KinopoiskService } from './services/kinopoisk.service'
import { MediaCacheService } from './services/media-cache.service'
import { MovieService } from './services/movie.service'
import { PersonService } from './services/person.service'
import { TmdbLocalizationService } from './services/tmdb-localization.service'
import { TvShowService } from './services/tv_show.service'

@Global()
@Module({
  controllers: [MediaController],
  providers: [
    MediaService,
    MediaCacheService,
    KinopoiskService,
    MovieService,
    PersonService,
    TvShowService,
    TmdbLocalizationService,
    GameService,
  ],
  exports: [MediaService],
})
export class MediaModule {}
