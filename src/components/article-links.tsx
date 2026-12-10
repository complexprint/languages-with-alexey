import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { languageNotes } from "@/content/language-notes";

/** Все статьи сайта (рубрика «Заметки о языках»). */
export const editorialArticles = languageNotes.map((note) => ({
  to: note.to,
  category: note.category,
  label: note.shortTitle,
  title: note.title,
  description: note.description,
  image: note.image,
  imageAlt: note.imageAlt,
}));

export function ArticleTeaserSection() {
  return (
    <section className="editorial-discover section-shell" aria-labelledby="editorial-discover-title">
      <div className="editorial-discover-heading">
        <div>
          <p className="eyebrow">Рубрика</p>
          <h2 id="editorial-discover-title">Заметки о языках</h2>
        </div>
        <p>Практические наблюдения о живой речи, вариантах языка, учёбе и жизни в других странах.</p>
      </div>
      <div className="editorial-teaser-grid">
        {editorialArticles.slice(0, 4).map((article) => (
          <Link className="editorial-teaser" key={article.to} to={article.to}>
            <img src={article.image} alt={article.imageAlt} loading="lazy" />
            <div className="editorial-teaser-copy">
              <p>{article.category}</p>
              <h3>{article.title}</h3>
              <span>
                Читать статью <ArrowUpRight aria-hidden="true" />
              </span>
            </div>
            <p className="editorial-teaser-description">{article.description}</p>
          </Link>
        ))}
      </div>
      <Link className="editorial-discover-all" to="/zametki">
        Все заметки о языках <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
