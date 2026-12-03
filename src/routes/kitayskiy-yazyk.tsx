import { createFileRoute } from "@tanstack/react-router";

import { FocusedLandingPage, type FocusedLandingPageContent } from "@/components/focused-landing-page";

const content: FocusedLandingPageContent = {
  eyebrow: "Мандаринский китайский · для начинающих",
  heading: "Мандаринский китайский с нуля — понятный старт в одном из самых востребованных языков мира",
  introduction:
    "Китайский язык всё активнее входит в деловую, образовательную и технологическую повестку, а интерес к нему в России и мире устойчиво растёт. Помогаю уверенно зайти в основы мандаринского китайского: поставить произношение, разобраться с тонами, пиньинем и базовыми иероглифами без перегрузки на старте.",
  image: "/mandarin-beginner-study.jpg",
  imageAlt: "Начинающая ученица практикует китайский язык за столом",
  imageCaption: "Пиньинь, тоны и первые иероглифы",
  topicsHeading: "Что освоим на этапе основ",
  topics: [
    {
      title: "Фонетика и тоны",
      detail:
        "Поставим правильное звучание и тоны с самого начала, чтобы вас понимали носители и не приходилось переучиваться позже.",
    },
    {
      title: "Иероглифика без паники",
      detail:
        "Разберём базовую логику строения иероглифов и повседневный словарный запас. Основной фокус — упрощённые иероглифы; при необходимости помогу и с традиционными.",
    },
    {
      title: "Базовые диалоги и речь",
      detail:
        "Освоим простые фразы для знакомства, путешествий, учёбы, деловых контактов и повседневного общения.",
    },
  ],
  mediaEyebrow: "Видеопримеры",
  mediaHeading: "Иероглифы и живая речь на китайском",
  media: [
    {
      type: "youtube-short",
      src: "https://www.youtube-nocookie.com/embed/VZfzd9bl2wM?rel=0",
      orientation: "portrait",
      caption: "С чего начать учить китайский: тоны, иероглифы, первые фразы",
    },
    {
      type: "youtube-short",
      src: "https://www.youtube-nocookie.com/embed/7oFwZeOBWmU?rel=0",
      orientation: "portrait",
      caption: "Хочешь выучить китайский? Первый урок бесплатно",
    },
  ],
  reasonsHeading: "Почему удобно начинать со мной",
  reasons: [
    {
      title: "Опыт жизни и учёбы на Тайване",
      detail:
        "Полгода жил и учился на Тайване, где каждый день общался по-китайски.",
    },
    {
      title: "Честный уровень и понятная методика",
      detail:
        "Мой уровень — разговорный (HSK 3). Не обещаю свободный китайский за месяц, зато даю крепкую базу для новичков и понятную систему дальнейшего роста.",
    },
    {
      title: "Объяснения на родном языке",
      detail:
        "Разбираем непривычные для русскоязычного человека звуки и структуру языка спокойно и последовательно.",
    },
  ],
  contactHeading: "Хотите заложить прочную базу в китайском языке?",
  contactText:
    "Напишите мне — обсудим, зачем вам китайский: для карьеры, учёбы, бизнеса или кругозора, — и подберём формат занятий.",
};

export const Route = createFileRoute("/kitayskiy-yazyk")({
  head: () => ({
    meta: [
      { title: "Мандаринский китайский с нуля — основы языка | Алексей Беспечный" },
      {
        name: "description",
        content:
          "Основы мандаринского китайского: произношение, тоны, пиньинь и иероглифы. Спокойный старт с преподавателем, учившимся на Тайване.",
      },
      { property: "og:title", content: "Мандаринский китайский с нуля — понятный старт" },
      {
        property: "og:description",
        content:
          "Пиньинь, тоны, базовые иероглифы и диалоги для начинающих. Онлайн-занятия с объяснениями по-русски.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://alexey-deutsch.ru/kitayskiy-yazyk" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://alexey-deutsch.ru/kitayskiy-yazyk" }],
  }),
  component: MandarinBeginnerPage,
});

function MandarinBeginnerPage() {
  return <FocusedLandingPage content={content} />;
}