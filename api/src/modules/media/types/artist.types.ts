import type { SpotifyImage } from '../services/spotify-client.service'
import type { SpotifyAlbumRaw } from './album.types'
import type { MusicAlbumRailItem, MusicTrackRailItem } from './music.types'
import type { SpotifyArtistRef, SpotifyExternalUrls } from './track.types'

export interface SpotifyArtistRaw extends SpotifyArtistRef {
  images?: SpotifyImage[]
  external_urls?: SpotifyExternalUrls
}

export interface SpotifyArtistReleasesRaw {
  items: Pick<SpotifyAlbumRaw, 'id' | 'name' | 'images' | 'release_date'>[]
  next: string | null
  limit: number
}

export interface ArtistProfile {
  id: string
  name: string
  pictureUrl: string | null
  spotifyUrl: string | null
}

export interface ArtistDetail extends ArtistProfile {
  tracks: MusicTrackRailItem[]
}

export interface ArtistReleases {
  items: MusicAlbumRailItem[]
  nextOffset: number | null
}
