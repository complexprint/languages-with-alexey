import { createFileRoute } from "@tanstack/react-router";

import { EditorialArticlePage } from "@/components/editorial-article-page";
import articleText from "@/content/articles/mandarin-chinese.md?raw";

const articleUrl = "https://alexey-deutsch.ru/zachem-uchit-kitayskiy-yazyk";
const articleImage = "https://alexey-deutsch.ru/chines_1.jpg";

const sectionHeadings = [
  "Они не только покупают. Они ещё и строят",
  "Они учились у вас. Теперь вы можете поучиться у них",
  "Китайский слишком сложный? Давайте проверим",
  "Что я понял за полгода на Тайване",
  "С чего начать",
  "Как я могу помочь",
];

export const Route = createFileRoute("/zachem-uchit-kitayskiy-yazyk")({
  head: () => ({
    meta: [
      {
        title: "Зачем учить китайский язык: возможности и опыт Тайваня | Алексей Беспечный",
      },
      {
        name: "description",
        content:
          "Зачем учить китайский, насколько сложны тоны и иероглифы и что даёт знание языка в путешествии, учёбе и работе. Опыт Алексея на Тайване.",
      },
      {
        property: "og:title",
        content: "Зачем учить китайский язык: возможности и опыт Тайваня",
      },
      {
        property: "og:description",
        content:
          "О китайском языке, тонах, иероглифах и первых шагах после полугода учёбы на Тайване.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: articleUrl },
      { property: "og:image", content: articleImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: articleImage },
    ],
    links: [{ rel: "canonical", href: articleUrl }],
  }),
  component: MandarinArticle,
});

function MandarinArticle() {
  return (
    <EditorialArticlePage
      content={articleText}
      category="Мандаринский китайский · возможности и культура"
      sectionHeadings={sectionHeadings}
      coverImage={{
        src: "/chines_1.jpg",
        alt: "Иллюстрация к статье о причинах учить китайский язык",
        caption: "Китайский язык помогает лучше понимать современную экономику и культуру.",
      }}
      inlineImage={{
        src: "/chines_2.jpg",
        alt: "Иллюстрация к личному опыту учёбы китайскому на Тайване",
        caption: "Полгода на Тайване показали, где китайский нужен за пределами аудитории.",
        insertAfterHeading: "Что я понял за полгода на Тайване",
      }}
      relatedArticle={{
        to: "/zachem-uchit-angliyskiy-i-nemetskiy",
        label: "Статья об английском и немецком",
        title: "Зачем учить английский и немецкий",
      }}
      landingPage={{ to: "/kitayskiy-yazyk", label: "Мандаринский для начинающих" }}
    />
  );
}