import { t, type Dictionary } from 'intlayer'

const discoverSearchContent = {
  key: 'discover-search',
  content: {
    MOVIE: {
      title: t({ en: 'Find movies', uk: 'Знайти фільми', ru: 'Найти фильмы' }),
      description: t({
        en: 'Search films to watch and archive in your life timeline.',
        uk: 'Шукайте фільми для перегляду та архівування у своїй часовій шкалі.',
        ru: 'Ищите фильмы для просмотра и архивации в своей временной шкале.',
      }),
      placeholder: t({ en: 'Search movies…', uk: 'Шукати фільми…', ru: 'Искать фильмы…' }),
    },
    TV_SHOW: {
      title: t({ en: 'Find TV shows', uk: 'Знайти серіали', ru: 'Найти сериалы' }),
      description: t({
        en: 'Search series and seasons worth following.',
        uk: 'Шукайте серіали та сезони, за якими варто стежити.',
        ru: 'Ищите сериалы и сезоны, за которыми стоит следить.',
      }),
      placeholder: t({ en: 'Search TV shows…', uk: 'Шукати серіали…', ru: 'Искать сериалы…' }),
    },
    GAME: {
      title: t({ en: 'Find games', uk: 'Знайти ігри', ru: 'Найти игры' }),
      description: t({
        en: 'Search playthroughs ahead of your next session.',
        uk: 'Шукайте ігри для наступного проходження.',
        ru: 'Ищите игры для следующего прохождения.',
      }),
      placeholder: t({ en: 'Search games…', uk: 'Шукати ігри…', ru: 'Искать игры…' }),
    },
  },
} satisfies Dictionary

export default discoverSearchContent
