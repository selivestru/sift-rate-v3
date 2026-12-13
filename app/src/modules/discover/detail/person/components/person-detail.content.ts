import { t, type Dictionary } from 'intlayer'

const personDetailContent = {
  key: 'person-detail',
  content: {
    person: t({ en: 'Person', uk: 'Персона', ru: 'Персона' }),
    biography: t({ en: 'Biography', uk: 'Біографія', ru: 'Биография' }),
    noBiography: t({
      en: 'No biography available yet.',
      uk: 'Біографії поки немає.',
      ru: 'Биографии пока нет.',
    }),
    readMore: t({ en: 'Read more', uk: 'Читати далі', ru: 'Читать далее' }),
    born: t({ en: 'Born', uk: 'Дата народження', ru: 'Дата рождения' }),
    died: t({ en: 'Died', uk: 'Дата смерті', ru: 'Дата смерти' }),
    birthplace: t({ en: 'Place of birth', uk: 'Місце народження', ru: 'Место рождения' }),
    filmography: t({ en: 'Filmography', uk: 'Фільмографія', ru: 'Фильмография' }),
    all: t({ en: 'All', uk: 'Усе', ru: 'Все' }),
    movies: t({ en: 'Movies', uk: 'Фільми', ru: 'Фильмы' }),
    shows: t({ en: 'TV shows', uk: 'Серіали', ru: 'Сериалы' }),
    sort: t({
      en: 'Sort filmography',
      uk: 'Сортувати фільмографію',
      ru: 'Сортировать фильмографию',
    }),
    newest: t({ en: 'Newest', uk: 'Нові', ru: 'Новые' }),
    oldest: t({ en: 'Oldest', uk: 'Старі', ru: 'Старые' }),
    movie: t({ en: 'Movie', uk: 'Фільм', ru: 'Фильм' }),
    show: t({ en: 'TV show', uk: 'Серіал', ru: 'Сериал' }),
    noCredits: t({ en: 'No works found.', uk: 'Робіт не знайдено.', ru: 'Работы не найдены.' }),
    showMore: t({ en: 'Show more', uk: 'Показати ще', ru: 'Показать ещё' }),
    notFound: t({ en: 'Person not found', uk: 'Персону не знайдено', ru: 'Персона не найдена' }),
    notFoundDescription: t({
      en: 'This person may no longer be in the catalog, or the link may be outdated.',
      uk: 'Можливо, персони більше немає в каталозі або посилання застаріло.',
      ru: 'Возможно, персоны больше нет в каталоге или ссылка устарела.',
    }),
    error: t({
      en: 'Couldn’t load this person. Please try again.',
      uk: 'Не вдалося завантажити персону. Спробуйте ще раз.',
      ru: 'Не удалось загрузить персону. Попробуйте ещё раз.',
    }),
    back: t({ en: 'Back to discover', uk: 'До пошуку', ru: 'К поиску' }),
    loading: t({ en: 'Loading person', uk: 'Завантаження персони', ru: 'Загрузка персоны' }),
  },
} satisfies Dictionary

export default personDetailContent
