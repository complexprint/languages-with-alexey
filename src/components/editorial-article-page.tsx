import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ArticleImage {
  src: string;
  alt: string;
  caption: string;
  insertAfterHeading?: string;
}

interface ArticleLink {
  to: "/zachem-uchit-angliyskiy-i-nemetskiy" | "/zachem-uchit-kitayskiy-yazyk";
  label: string;
  title: string;
}

interface LandingLink {
  to: "/pereezd-v-es" | "/kitayskiy-yazyk";
  label: string;
}

interface EditorialArticlePageProps {
  content: string;
  category: string;
  sectionHeadings: readonly string[];
  coverImage: ArticleImage;
  inlineImage: ArticleImage;
  relatedArticle: ArticleLink;
  landingPage: LandingLink;
}

interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

function parseArticle(content: string, knownHeadings: readonly string[]) {
  const [headerBlock = "", ...bodyBlocks] = content.trim().split(/\n\s*\n/);
  const [title = "", ...bylineLines] = headerBlock.split(/\r?\n/);
  const headingSet = new Set(knownHeadings);
  const sections: ArticleSection[] = [];
  let currentHeading: string | undefined;
  let currentParagraphs: string[] = [];

  const saveSection = () => {
    if (currentHeading || currentParagraphs.length > 0) {
      sections.push({
        ...(currentHeading ? { heading: currentHeading } : {}),
        paragraphs: currentParagraphs,
      });
    }
    currentHeading = undefined;
    currentParagraphs = [];
  };

  for (const block of bodyBlocks) {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const [firstLine = "", ...remainingLines] = lines;

    if (headingSet.has(firstLine)) {
      saveSection();
      currentHeading = firstLine;
      const remainder = remainingLines.join(" ").trim();
      if (remainder) currentParagraphs.push(remainder);
      continue;
    }

    const paragraph = lines.join(" ").trim();
    if (paragraph) currentParagraphs.push(paragraph);
  }

  saveSection();

  return {
    title: title.trim(),
    byline: bylineLines.join(" ").trim(),
    sections,
  };
}

function ArticleFigure({ image, cover = false }: { image: ArticleImage; cover?: boolean }) {
  return (
    <figure className={cover ? "editorial-cover" : "editorial-inline-figure"}>
      <img src={image.src} alt={image.alt} loading={cover ? "eager" : "lazy"} />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

export function EditorialArticlePage({
  content,
  category,
  sectionHeadings,
  coverImage,
  inlineImage,
  relatedArticle,
  landingPage,
}: EditorialArticlePageProps) {
  const article = parseArticle(content, sectionHeadings);

  return (
    <main className="editorial-page">
      <header className="editorial-header section-shell">
        <Link className="brand-mark" to="/" aria-label="Алексей Беспечный — главная">
          <span className="brand-monogram">А.</span>
          <span className="brand-name">Алексей Беспечный</span>
        </Link>
        <nav aria-label="Страницы сайта">
          <Link to="/">Главная</Link>
          <Link to={landingPage.to}>{landingPage.label}</Link>
          <Link to="/zametki">Заметки о языках</Link>
          <a href="#article-contact">Контакты</a>
        </nav>
      </header>

      <div className="editorial-hero section-shell">
        <p className="eyebrow">{category}</p>
        <h1>{article.title}</h1>
        <p className="editorial-byline">{article.byline}</p>
        <ArticleFigure image={coverImage} cover />
      </div>

      <article className="editorial-body">
        <div className="editorial-prose">
          {article.sections.map((section, index) => (
            <section className="editorial-section" key={`${section.heading ?? "intro"}-${index}`}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
              ))}
              {section.heading === inlineImage.insertAfterHeading && <ArticleFigure image={inlineImage} />}
            </section>
          ))}
        </div>
      </article>

      <section id="article-contact" className="editorial-contact">
        <div className="section-shell editorial-contact-inner">
          <div>
            <p className="eyebrow">Первое знакомство бесплатно</p>
            <h2>Обсудим, с чего начать?</h2>
            <p>Расскажите о своей цели — вместе подберём удобный формат занятий.</p>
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

      <footer className="editorial-footer section-shell">
        <Link to="/">На главную</Link>
        <Link to={landingPage.to}>{landingPage.label}</Link>
        <Link to="/zametki">Заметки о языках</Link>
        <Link to={relatedArticle.to}>
          {relatedArticle.title} <ArrowUpRight aria-hidden="true" />
        </Link>
      </footer>
    </main>
  );
}