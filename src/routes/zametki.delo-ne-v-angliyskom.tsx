import { createFileRoute } from "@tanstack/react-router";

import { LanguageNotePage, languageNoteHead } from "@/components/language-note-page";
import content from "@/content/zametki/delo-ne-v-angliyskom.md?raw";

const route = "/zametki/delo-ne-v-angliyskom" as const;

export const Route = createFileRoute("/zametki/delo-ne-v-angliyskom")({
  head: () => languageNoteHead(route, content, "Дело не в английском: ребёнку мешает внимание, а не язык"),
  component: () => (
    <LanguageNotePage
      route={route}
      content={content}
      cover={{
        src: "/comic-kto-vinovat.png",
        alt: "Комикс «Кто виноват»: что думали родители, что увидел репетитор английского и что мы изменили",
        caption: "Комикс 1. Кто виноват: что думали родители, что увидел репетитор и что мы изменили.",
        shape: "wide",
      }}
      figures={[
        {
          src: "/comic-pirat-i-sledovatel.png",
          alt: "Комикс «Пират и следователь»: игровые задания на уроке английского для ребёнка 11 лет",
          caption: "Комикс 2. Пират и следователь: рисуем и описываем пирата, ищем ошибки — и слышим «давай ещё».",
          shape: "wide",
          afterHeading: "Что я поменял: 7 приёмов, которые держат внимание",
        },
      ]}
      related={["/zametki/avstriyskiy-nemeckiy", "/zametki/tayvanskiy-kitayskiy", "/zachem-uchit-angliyskiy-i-nemetskiy"]}
    />
  ),
});
