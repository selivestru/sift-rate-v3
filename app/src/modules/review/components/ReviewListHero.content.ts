import { plural, t, type Dictionary } from 'intlayer'

const reviewListHeroContent = {
  key: 'review-list-hero',
  content: {
    description: t({
      en: 'Ratings and notes on movies, TV shows, and games.',
      uk: 'Оцінки й нотатки про фільми, серіали та ігри.',
      ru: 'Оценки и заметки о фильмах, сериалах и играх.',
    }),
    loadingReviewCount: t({
      en: 'Loading review count',
      uk: 'Завантаження кількості рецензій',
      ru: 'Загрузка количества рецензий',
    }),
    reviewCount: plural({
      one: t({
        en: '{{count}} review logged in your archive',
        uk: '{{count}} рецензія у вашому архіві',
        ru: '{{count}} рецензия в вашем архиве',
      }),
      few: t({
        en: '{{count}} reviews logged in your archive',
        uk: '{{count}} рецензії у вашому архіві',
        ru: '{{count}} рецензии в вашем архиве',
      }),
      many: t({
        en: '{{count}} reviews logged in your archive',
        uk: '{{count}} рецензій у вашому архіві',
        ru: '{{count}} рецензий в вашем архиве',
      }),
      other: t({
        en: '{{count}} reviews logged in your archive',
        uk: '{{count}} рецензії у вашому архіві',
        ru: '{{count}} рецензии в вашем архиве',
      }),
    }),
    logged: t({
      en: 'logged',
      uk: 'додано',
      ru: 'добавлено',
    }),
  },
} satisfies Dictionary

export default reviewListHeroContent
