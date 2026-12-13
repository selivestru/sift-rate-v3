import { Matches } from 'class-validator'

export class ArtistByIdParamsDto {
  @Matches(/^[a-zA-Z0-9]{22}$/)
  externalId!: string
}
