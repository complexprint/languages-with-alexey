import { createFileRoute } from "@tanstack/react-router";

import { LanguageNotePage, languageNoteHead } from "@/components/language-note-page";
import content from "@/content/zametki/tayvanskiy-kitayskiy.md?raw";

const route = "/zametki/tayvanskiy-kitayskiy" as const;

export const Route = createFileRoute("/zametki/tayvanskiy-kitayskiy")({
  head: () => languageNoteHead(route, content, "Тайваньский китайский: отличия от китайского в КНР"),
  component: () => (
    <LanguageNotePage
      route={route}
      content={content}
      cover={{
        src: "/taichung-temple.jpg",
        alt: "Один из множества храмов в Тайчунге — тайваньский китайский в живой среде",
        caption: "Один из множества храмов в Тайчунге. Традиционные иероглифы здесь повсюду — на вывесках, табличках и колоннах.",
        shape: "portrait",
      }}
      figures={[
        {
          src: "/chinese-notebook.jpg",
          alt: "Тетрадь с иероглифами, пиньинем и переводом — записи с занятий китайским",
          caption: "Мои записи с занятий: иероглифы, произношение и перевод на одной странице.",
          shape: "portrait",
          afterHeading: "Традиционные иероглифы и чжуинь (бопомофо)",
        },
      ]}
      related={["/zametki/avstriyskiy-nemeckiy", "/zachem-uchit-kitayskiy-yazyk", "/zametki/delo-ne-v-angliyskom"]}
    />
  ),
});
