import { t, type Dictionary } from 'intlayer'

const discoverPageContent = {
  key: 'discover-page',
  content: {
    title: t({ en: 'Explore the catalog', uk: 'Дослідити каталог', ru: 'Исследовать каталог' }),
    description: t({
      en: 'Pick a medium and start searching.',
      uk: 'Оберіть тип медіа та почніть пошук.',
      ru: 'Выберите тип медиа и начните поиск.',
    }),
    footer: t({
      en: 'Discover is for finding something new. Your reviews and planned items live in Library.',
      uk: 'Каталог допомагає знаходити нове. Ваші рецензії та заплановані медіа зберігаються в Бібліотеці.',
      ru: 'Каталог помогает находить новое. Ваши рецензии и запланированные медиа находятся в Библиотеке.',
    }),
  },
} satisfies Dictionary

export default discoverPageContent
