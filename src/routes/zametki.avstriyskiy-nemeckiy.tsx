import { createFileRoute } from "@tanstack/react-router";

import { LanguageNotePage, languageNoteHead } from "@/components/language-note-page";
import content from "@/content/zametki/avstriyskiy-nemeckiy.md?raw";

const route = "/zametki/avstriyskiy-nemeckiy" as const;

export const Route = createFileRoute("/zametki/avstriyskiy-nemeckiy")({
  head: () => languageNoteHead(route, content, "Австрийский немецкий: отличия от немецкого в Германии"),
  component: () => (
    <LanguageNotePage
      route={route}
      content={content}
      cover={{
        src: "/jku-linz-university.jpg",
        alt: "Университет Кеплера JKU в Линце зимой — австрийский немецкий в учёбе и жизни",
        caption: "Университет Кеплера (JKU) в Линце. Здесь австрийский немецкий звучит в аудиториях, коридорах и в очереди в столовой.",
        shape: "landscape",
      }}
      related={["/zametki/tayvanskiy-kitayskiy", "/zachem-uchit-angliyskiy-i-nemetskiy", "/zametki/delo-ne-v-angliyskom"]}
    />
  ),
});
