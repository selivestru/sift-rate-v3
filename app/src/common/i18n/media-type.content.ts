import { t, type Dictionary } from 'intlayer'

const mediaTypeContent = {
  key: 'media-type',
  content: {
    MOVIE: t({
      en: 'Movies',
      uk: 'Фільми',
      ru: 'Фильмы',
    }),
    TV_SHOW: t({
      en: 'TV Shows',
      uk: 'Серіали',
      ru: 'Сериалы',
    }),
    GAME: t({
      en: 'Games',
      uk: 'Ігри',
      ru: 'Игры',
    }),
    MOVIE_ONE: t({
      en: 'Movie',
      uk: 'Фільм',
      ru: 'Фильм',
    }),
    TV_SHOW_ONE: t({
      en: 'Series',
      uk: 'Серіал',
      ru: 'Сериал',
    }),
    GAME_ONE: t({
      en: 'Game',
      uk: 'Гра',
      ru: 'Игра',
    }),
  },
} satisfies Dictionary

export default mediaTypeContent
