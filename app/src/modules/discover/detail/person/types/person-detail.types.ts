export interface PersonCredit {
  id: string
  mediaType: 'MOVIE' | 'TV_SHOW'
  title: string
  year: string
  posterUrl: string | null
  character: string
}

export interface PersonDetail {
  id: string
  name: string
  profileUrl: string | null
  birthday: string | null
  deathday: string | null
  placeOfBirth: string | null
  biography: string
  filmography: PersonCredit[]
}
