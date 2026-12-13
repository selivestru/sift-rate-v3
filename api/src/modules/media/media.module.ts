import { Global, Module } from '@nestjs/common'

import { MediaController } from './media.controller'
import { MediaService } from './media.service'
import { AlbumService } from './services/album.service'
import { ArtistService } from './services/artist.service'
import { BookService } from './services/book.service'
import { GameService } from './services/game.service'
import { KinopoiskService } from './services/kinopoisk.service'
import { MediaCacheService } from './services/media-cache.service'
import { MovieService } from './services/movie.service'
import { PersonService } from './services/person.service'
import { SpotifyClientService } from './services/spotify-client.service'
import { TmdbLocalizationService } from './services/tmdb-localization.service'
import { TrackService } from './services/track.service'
import { TvShowService } from './services/tv_show.service'

@Global()
@Module({
  controllers: [MediaController],
  providers: [
    MediaService,
    MediaCacheService,
    KinopoiskService,
    SpotifyClientService,
    ArtistService,
    MovieService,
    PersonService,
    TvShowService,
    TmdbLocalizationService,
    TrackService,
    AlbumService,
    GameService,
    BookService,
  ],
  exports: [MediaService],
})
export class MediaModule {}
