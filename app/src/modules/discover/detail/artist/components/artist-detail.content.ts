import { t, type Dictionary } from 'intlayer'

const artistDetailContent = {
  key: 'artist-detail',
  content: {
    artist: t({ en: 'Artist', uk: 'Виконавець', ru: 'Исполнитель' }),
    artists: t({ en: 'Artists', uk: 'Виконавці', ru: 'Исполнители' }),
    openInSpotify: t({
      en: 'Open in Spotify',
      uk: 'Відкрити у Spotify',
      ru: 'Открыть в Spotify',
    }),
    tracks: t({ en: 'Tracks', uk: 'Треки', ru: 'Треки' }),
    releases: t({ en: 'Releases', uk: 'Релізи', ru: 'Релизы' }),
    noReleases: t({
      en: 'No releases found.',
      uk: 'Релізів не знайдено.',
      ru: 'Релизы не найдены.',
    }),
    releasesError: t({
      en: 'Couldn’t load releases. Please try again.',
      uk: 'Не вдалося завантажити релізи. Спробуйте ще раз.',
      ru: 'Не удалось загрузить релизы. Попробуйте ещё раз.',
    }),
    showMore: t({ en: 'Show more', uk: 'Показати ще', ru: 'Показать ещё' }),
    loadingReleases: t({
      en: 'Loading releases',
      uk: 'Завантаження релізів',
      ru: 'Загрузка релизов',
    }),
    notFound: t({
      en: 'Artist not found',
      uk: 'Виконавця не знайдено',
      ru: 'Исполнитель не найден',
    }),
    notFoundDescription: t({
      en: 'This artist may no longer be in the catalog, or the link may be outdated.',
      uk: 'Можливо, виконавця більше немає в каталозі або посилання застаріло.',
      ru: 'Возможно, исполнителя больше нет в каталоге или ссылка устарела.',
    }),
    error: t({
      en: 'Couldn’t load this artist. Please try again.',
      uk: 'Не вдалося завантажити виконавця. Спробуйте ще раз.',
      ru: 'Не удалось загрузить исполнителя. Попробуйте ещё раз.',
    }),
    back: t({ en: 'Back to discover', uk: 'До пошуку', ru: 'К поиску' }),
    loading: t({ en: 'Loading artist', uk: 'Завантаження виконавця', ru: 'Загрузка исполнителя' }),
  },
} satisfies Dictionary

export default artistDetailContent
