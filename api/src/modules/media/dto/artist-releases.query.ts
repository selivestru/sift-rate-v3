import { Matches } from 'class-validator'

export class ArtistReleasesQueryDto {
  @Matches(/^(0|[1-9]\d{0,5})$/)
  offset = '0'
}
