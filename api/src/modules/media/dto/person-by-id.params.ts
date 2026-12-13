import { Matches } from 'class-validator'

export class PersonByIdParamsDto {
  @Matches(/^[1-9]\d{0,9}$/)
  externalId!: string
}
