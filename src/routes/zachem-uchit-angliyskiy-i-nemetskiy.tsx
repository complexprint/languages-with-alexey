import { createFileRoute } from "@tanstack/react-router";

import { EditorialArticlePage } from "@/components/editorial-article-page";
import articleText from "@/content/articles/english-and-german.md?raw";

const articleUrl = "https://alexey-deutsch.ru/zachem-uchit-angliyskiy-i-nemetskiy";
const articleImage = "https://alexey-deutsch.ru/english_1.jpg";

const sectionHeadings = [
  "Интернет говорит не по-русски",
  "Первоисточник: лучший друг критического мышления",
  "Книги в оригинале: Кафка не обязан звучать по-русски",
  "«Я учил язык, приехал и ничего не понял»",
  "Как учить, чтобы потом не страдать",
  "Как я могу помочь",
];

export const Route = createFileRoute("/zachem-uchit-angliyskiy-i-nemetskiy")({
  head: () => ({
    meta: [
      {
        title: "Зачем учить английский и немецкий — язык в Европе | Алексей Беспечный",
      },
      {
        name: "description",
        content:
          "Почему английский и немецкий помогают ориентироваться в Европе, читать первоисточники и понимать живую речь. Личный опыт Алексея Беспечного.",
      },
      {
        property: "og:title",
        content: "Зачем учить английский и немецкий: язык для жизни в Европе",
      },
      {
        property: "og:description",
        content:
          "О переезде, первоисточниках, книгах в оригинале и разнице между учебными записями и живой речью.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: articleUrl },
      { property: "og:image", content: articleImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: articleImage },
    ],
    links: [{ rel: "canonical", href: articleUrl }],
  }),
  component: EnglishAndGermanArticle,
});

function EnglishAndGermanArticle() {
  return (
    <EditorialArticlePage
      content={articleText}
      category="Английский и немецкий · языки для жизни"
      sectionHeadings={sectionHeadings}
      coverImage={{
        src: "/english_1.jpg",
        alt: "Иллюстрация к статье о том, зачем учить английский и немецкий",
        caption: "Язык помогает ориентироваться в Европе — от повседневных дел до учёбы и работы.",
      }}
      inlineImage={{
        src: "/english_2.jpg",
        alt: "Иллюстрация к разделу о живой речи и понимании языка на слух",
        caption: "Живая речь звучит быстрее и разнообразнее, чем записи в учебнике.",
        insertAfterHeading: "«Я учил язык, приехал и ничего не понял»",
      }}
      relatedArticle={{
        to: "/zachem-uchit-kitayskiy-yazyk",
        label: "Статья о китайском языке",
        title: "Зачем учить китайский язык",
      }}
      landingPage={{ to: "/pereezd-v-es", label: "Немецкий для переезда в ЕС" }}
    />
  );
}