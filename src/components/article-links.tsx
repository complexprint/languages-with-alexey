import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const editorialArticles = [
  {
    to: "/zachem-uchit-angliyskiy-i-nemetskiy" as const,
    category: "Английский и немецкий",
    label: "Зачем учить английский и немецкий",
    title: "Зачем учить английский и немецкий",
    description:
      "О том, почему учебных записей недостаточно и как подготовить слух к живому языку в Европе.",
    image: "/english_1.jpg",
    imageAlt: "Иллюстрация к статье об английском и немецком языках",
  },
  {
    to: "/zachem-uchit-kitayskiy-yazyk" as const,
    category: "Мандаринский китайский",
    label: "Зачем учить китайский",
    title: "Зачем учить китайский язык",
    description:
      "Китайский в современном мире, первые сложности языка и опыт учёбы на Тайване.",
    image: "/chines_1.jpg",
    imageAlt: "Иллюстрация к статье о китайском языке",
  },
] as const;

export function ArticleTeaserSection() {
  return (
    <section className="editorial-discover section-shell" aria-labelledby="editorial-discover-title">
      <div className="editorial-discover-heading">
        <div>
          <p className="eyebrow">Из заметок преподавателя</p>
          <h2 id="editorial-discover-title">Почитать о языках</h2>
        </div>
        <p>Практические наблюдения о речи, учёбе и жизни в других странах.</p>
      </div>
      <div className="editorial-teaser-grid">
        {editorialArticles.map((article) => (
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
    </section>
  );
}