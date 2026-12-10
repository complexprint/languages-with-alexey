import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatNoteDate,
  getNote,
  languageNotes,
  SITE_URL,
  type LanguageNoteRoute,
} from "@/content/language-notes";
import { MarkdownBlockView, parseNote, renderInline, stripInline } from "@/lib/simple-markdown";

export interface NoteFigure {
  src: string;
  alt: string;
  caption: string;
  /** wide — комикс/панорама без обрезки, portrait — вертикальное фото, landscape — обычное фото */
  shape: "wide" | "portrait" | "landscape";
  /** Вставить после раздела с этим заголовком; без значения — обложка */
  afterHeading?: string;
}

interface LanguageNotePageProps {
  route: LanguageNoteRoute;
  content: string;
  cover: NoteFigure;
  figures?: NoteFigure[];
  related: LanguageNoteRoute[];
}

function Figure({ figure, cover = false }: { figure: NoteFigure; cover?: boolean }) {
  return (
    <figure className={`note-figure note-figure--${figure.shape}${cover ? " note-figure--cover" : ""}`}>
      <img src={figure.src} alt={figure.alt} loading={cover ? "eager" : "lazy"} decoding="async" />
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}

/** head() для страницы заметки: title, description, canonical, Open Graph, Article + FAQPage JSON-LD */
export function languageNoteHead(route: LanguageNoteRoute, content: string, metaTitle: string) {
  const note = getNote(route);
  const url = `${SITE_URL}${route}`;
  const image = `${SITE_URL}${note.image}`;
  const parsed = parseNote(content);

  const scripts = [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: note.title,
        description: note.description,
        image,
        datePublished: note.published,
        dateModified: note.published,
        inLanguage: "ru",
        mainEntityOfPage: url,
        isPartOf: { "@type": "Blog", name: "Заметки о языках", url: `${SITE_URL}/zametki` },
        author: { "@type": "Person", name: "Алексей Беспечный", url: `${SITE_URL}/` },
        publisher: { "@type": "Person", name: "Алексей Беспечный", url: `${SITE_URL}/` },
      }),
    },
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Заметки о языках", item: `${SITE_URL}/zametki` },
          { "@type": "ListItem", position: 3, name: note.title, item: url },
        ],
      }),
    },
  ];

  if (parsed.faq.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: parsed.faq.map((item) => ({
          "@type": "Question",
          name: stripInline(item.question),
          acceptedAnswer: { "@type": "Answer", text: stripInline(item.answer) },
        })),
      }),
    });
  }

  return {
    meta: [
      { title: `${metaTitle} | Алексей Беспечный` },
      { name: "description", content: note.description },
      { property: "og:title", content: note.title },
      { property: "og:description", content: note.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "article:published_time", content: note.published },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

export function NotesHeader() {
  return (
    <header className="editorial-header section-shell">
      <Link className="brand-mark" to="/" aria-label="Алексей Беспечный — главная">
        <span className="brand-monogram">А.</span>
        <span className="brand-name">Алексей Беспечный</span>
      </Link>
      <nav aria-label="Страницы сайта">
        <Link to="/">Главная</Link>
        <Link to="/zametki">Заметки о языках</Link>
        <a href="#article-contact">Контакты</a>
      </nav>
    </header>
  );
}

export function NotesContact() {
  return (
    <section id="article-contact" className="editorial-contact">
      <div className="section-shell editorial-contact-inner">
        <div>
          <p className="eyebrow">Первое знакомство бесплатно</p>
          <h2>Хотите понимать живую речь, а не только учебник?</h2>
          <p>Немецкий, английский и китайский онлайн. Расскажите о своей цели — вместе подберём формат занятий.</p>
        </div>
        <div className="editorial-contact-actions">
          <Button asChild size="lg" className="article-contact-button">
            <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
              Записаться на бесплатное знакомство <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <a href="https://t.me/+4368181411499" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Telegram
          </a>
        </div>
      </div>
    </section>
  );
}

export function NoteCard({ route }: { route: LanguageNoteRoute }) {
  const note = getNote(route);
  return (
    <Link className="note-card" to={note.to}>
      <img src={note.image} alt={note.imageAlt} loading="lazy" decoding="async" />
      <div className="note-card-copy">
        <p className="note-card-category">{note.category}</p>
        <h3>{note.title}</h3>
        <p className="note-card-description">{note.description}</p>
        <span className="note-card-meta">
          <Clock aria-hidden="true" /> {note.readingMinutes} мин · {formatNoteDate(note.published)}
        </span>
      </div>
    </Link>
  );
}

export function LanguageNotePage({ route, content, cover, figures = [], related }: LanguageNotePageProps) {
  const note = getNote(route);
  const parsed = parseNote(content);

  return (
    <main className="editorial-page note-page">
      <NotesHeader />

      <div className={`note-hero section-shell note-hero--${cover.shape}`}>
        <div className="note-hero-copy">
          <nav className="note-breadcrumbs" aria-label="Навигация">
            <Link to="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <Link to="/zametki">Заметки о языках</Link>
          </nav>
          <p className="eyebrow">{note.category}</p>
          <h1>{note.title}</h1>
          <p className="note-meta">
            <time dateTime={note.published}>{formatNoteDate(note.published)}</time>
            <span aria-hidden="true">·</span>
            {note.readingMinutes} мин чтения
          </p>
          {parsed.byline && <p className="editorial-byline">{parsed.byline}</p>}
        </div>
        <Figure figure={cover} cover />
      </div>

      <article className="editorial-body">
        <div className="editorial-prose note-prose">
          {parsed.shortAnswer && (
            <aside className="note-short-answer">
              <p className="note-short-answer-label">Коротко</p>
              <p>{renderInline(parsed.shortAnswer, "short")}</p>
            </aside>
          )}

          {parsed.sections.map((section, sectionIndex) => {
            const key = `s${sectionIndex}`;
            const isFaq = section.heading === parsed.faqHeading;
            return (
              <section className="editorial-section" key={key}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.blocks.map((block, blockIndex) => (
                  <MarkdownBlockView block={block} blockKey={`${key}-${blockIndex}`} key={`${key}-${blockIndex}`} />
                ))}
                {isFaq && (
                  <div className="faq-list note-faq">
                    {parsed.faq.map((item, faqIndex) => (
                      <details className="faq-item" key={`${key}-faq-${faqIndex}`}>
                        <summary>{renderInline(item.question, `${key}-q-${faqIndex}`)}</summary>
                        <p>{renderInline(item.answer, `${key}-a-${faqIndex}`)}</p>
                      </details>
                    ))}
                  </div>
                )}
                {figures
                  .filter((figure) => figure.afterHeading && figure.afterHeading === section.heading)
                  .map((figure) => (
                    <Figure figure={figure} key={figure.src} />
                  ))}
              </section>
            );
          })}

          <p className="note-author-link">
            Обо мне и моих проектах:{" "}
            <a href="https://alex-gsm.at" target="_blank" rel="noreferrer">
              alex-gsm.at
            </a>
          </p>
        </div>
      </article>

      <NotesContact />

      <section className="note-related section-shell" aria-labelledby="note-related-title">
        <div className="note-related-heading">
          <h2 id="note-related-title">Читайте также</h2>
          <Link to="/zametki">
            Все заметки <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="note-grid note-grid--related">
          {related.map((item) => (
            <NoteCard route={item} key={item} />
          ))}
        </div>
      </section>

      <footer className="editorial-footer section-shell">
        <Link to="/">На главную</Link>
        <Link to="/zametki">Заметки о языках</Link>
        {languageNotes
          .filter((item) => item.to !== route)
          .slice(0, 3)
          .map((item) => (
            <Link to={item.to} key={item.to}>
              {item.shortTitle}
            </Link>
          ))}
      </footer>
    </main>
  );
}
