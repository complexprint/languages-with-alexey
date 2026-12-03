import { createFileRoute } from "@tanstack/react-router";

import { FocusedLandingPage, type FocusedLandingPageContent } from "@/components/focused-landing-page";

const content: FocusedLandingPageContent = {
  eyebrow: "Немецкий · переезд в Евросоюз",
  heading: "Немецкий для переезда в ЕС — для учёбы, работы и адаптации в новой стране",
  introduction:
    "С 2018 года живу в Австрии — учусь, работаю и каждый день общаюсь на немецком. Помогаю подготовиться к переезду в Евросоюз с опорой на живой язык и реальные жизненные ситуации, а не только на сухие диалоги из учебника.",
  image: "/eu-relocation-learning.jpg",
  imageAlt: "Человек готовится к переезду в Австрию у окна с видом на город",
  imageCaption: "Готовимся к повседневной жизни в новой стране",
  topicsHeading: "Что нужно на старте перед переездом",
  topics: [
    {
      title: "Разговорная база и повседневная речь",
      detail:
        "Как объясниться в быту, в магазине, банке, при аренде жилья или обращении в службы.",
    },
    {
      title: "Учёба и университетская среда",
      detail:
        "Разберём учебные формулировки, переписку и общение с преподавателями и однокурсниками. При необходимости подключим английский: уровень C1, университетский опыт в Австрии проходит на английском.",
    },
    {
      title: "Работа, резюме и собеседования",
      detail:
        "Деловая лексика, переписка, самопрезентация и профессиональное общение в немецкоязычной среде.",
    },
    {
      title: "Разница между учебником и реальностью",
      detail:
        "Устойчивые выражения, формальный и неформальный тон, культурные нюансы общения в Германии и Австрии.",
    },
  ],
  mediaEyebrow: "Живая среда",
  mediaHeading: "Жизнь, учёба и общение в немецкоязычных странах",
  media: [
    {
      type: "youtube-short",
      src: "https://www.youtube-nocookie.com/embed/2msa7C7JhMg?rel=0",
      orientation: "portrait",
      caption: "Немецкий для переезда в Австрию и Германию: с чего начать",
    },
    {
      type: "youtube-short",
      src: "https://www.youtube-nocookie.com/embed/823NcAUJnYo?rel=0",
      orientation: "portrait",
      caption: "Видео-знакомство: о немецком, учёбе и работе в Австрии",
    },
    {
      type: "image",
      src: "/fun.jpg",
      orientation: "portrait",
      alt: "Неформальное общение и жизнь в немецкоязычной среде",
      caption: "Язык работает лучше всего в живом общении",
    },
  ],
  reasonsHeading: "Почему стоит готовиться со мной",
  reasons: [
    {
      title: "Более 8 лет в немецкоязычной среде",
      detail:
        "Знаю язык изнутри по учёбе, работе в австрийских компаниях и публикациям в региональных СМИ.",
    },
    {
      title: "Объясняю логику по-русски",
      detail:
        "Вы понимаете, почему фраза звучит естественно или официально, и быстрее перестаёте переводить каждое слово в уме.",
    },
    {
      title: "Подготовка под ваш маршрут",
      detail:
        "Подстроим занятия под сроки, уровень и цель — поступление, трудоустройство или подготовку к языковому этапу.",
    },
  ],
  contactHeading: "Планируете переезд в ЕС для учёбы или работы?",
  contactText:
    "Напишите мне — разберём вашу цель, текущий уровень и соберём понятный план подготовки.",
};

export const Route = createFileRoute("/pereezd-v-es")({
  head: () => ({
    meta: [
      { title: "Немецкий для переезда в ЕС: учёба и работа — Алексей Беспечный" },
      {
        name: "description",
        content:
          "Подготовка к переезду в Евросоюз: немецкий для быта, учёбы, работы и адаптации. Онлайн-занятия и бесплатная встреча-знакомство.",
      },
      { property: "og:title", content: "Немецкий для переезда в ЕС — учёба и работа" },
      {
        property: "og:description",
        content:
          "Практический немецкий для жизни, учёбы и работы в новой стране с объяснениями по-русски.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://alexey-deutsch.ru/pereezd-v-es" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://alexey-deutsch.ru/pereezd-v-es" }],
  }),
  component: EuropeRelocationPage,
});

function EuropeRelocationPage() {
  return <FocusedLandingPage content={content} />;
}