import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { NoteCard, NotesContact, NotesHeader } from "@/components/language-note-page";
import { languageNotes, SITE_URL, type LanguageNoteTopic } from "@/content/language-notes";

const pageUrl = `${SITE_URL}/zametki`;
const description =
  "Полезные заметки преподавателя о немецком, английском и китайском: живая речь, отличия вариантов языка, экзамены и истории учеников.";

export const Route = createFileRoute("/zametki/")({
  head: () => ({
    meta: [
      { title: "Заметки о языках: немецкий, английский, китайский | Алексей Беспечный" },
      { name: "description", content: description },
      { property: "og:title", content: "Заметки о языках — Алексей Беспечный" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: `${SITE_URL}${languageNotes[0]?.image ?? "/taichung-temple.jpg"}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Заметки о языках",
          description,
          url: pageUrl,
          inLanguage: "ru",
          author: { "@type": "Person", name: "Алексей Беспечный", url: `${SITE_URL}/` },
          blogPost: languageNotes.map((note) => ({
            "@type": "BlogPosting",
            headline: note.title,
            url: `${SITE_URL}${note.to}`,
            datePublished: note.published,
            image: `${SITE_URL}${note.image}`,
          })),
        }),
      },
    ],
  }),
  component: NotesIndex,
});

const topics: Array<"Все" | LanguageNoteTopic> = ["Все", "Немецкий", "Английский", "Китайский"];

function NotesIndex() {
  const [topic, setTopic] = useState<(typeof topics)[number]>("Все");
  const visible = topic === "Все" ? languageNotes : languageNotes.filter((note) => note.topics.includes(topic));
  const [featured, ...rest] = visible;

  return (
    <main className="editorial-page note-page">
      <NotesHeader />

      <div className="notes-index-hero section-shell">
        <p className="eyebrow">Рубрика</p>
        <h1>Заметки о языках</h1>
        <p>
          Наблюдения преподавателя, который живёт в Австрии и учился на Тайване: чем живая речь отличается от
          учебника, какой вариант языка выбрать и что делать, если учёба не идёт.
        </p>
        <div className="notes-filter" role="group" aria-label="Фильтр по языку">
          {topics.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={topic === item}
              className={topic === item ? "is-active" : undefined}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <section className="section-shell notes-index-list" aria-label="Список заметок">
        {featured && (
          <div className="note-grid note-grid--featured">
            <NoteCard route={featured.to} />
          </div>
        )}
        {rest.length > 0 && (
          <div className="note-grid">
            {rest.map((note) => (
              <NoteCard route={note.to} key={note.to} />
            ))}
          </div>
        )}
      </section>

      <NotesContact />
    </main>
  );
}
