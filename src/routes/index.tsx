import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Check,
  Clock3,
  Globe2,
  Languages,
  MessageCircle,
  MonitorPlay,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import portrait from "@/assets/aleksei-portrait.jpeg.asset.json";
import profilePortrait from "@/assets/aleksei-profile.jpeg.asset.json";
import speakingPhoto from "@/assets/aleksei-speaking.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Алексей Беспечный — немецкий, английский и китайский онлайн" },
      {
        name: "description",
        content:
          "Живой немецкий из Австрии и занятия по английскому и мандаринскому китайскому. Объясняю по-русски. Первое знакомство бесплатно.",
      },
      { property: "og:title", content: "Алексей Беспечный — языки, на которых говорят" },
      {
        property: "og:description",
        content:
          "Немецкий с опытом жизни в Австрии, английский и мандаринский китайский. Онлайн, с объяснениями по-русски.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const benefits = [
  "Живой немецкий: естественные выражения и культура общения",
  "Сложное становится понятным — объясняю по-русски",
  "Практика с первых минут, без зубрёжки",
  "Индивидуальный план под ваши цели и интересы",
  "Ошибаться нормально: так язык становится вашим",
];

const subjects = [
  {
    icon: "🇩🇪",
    eyebrow: "C2 · Живу в Австрии с 2018 года",
    name: "Немецкий",
    subtitle: "Естественно, а не по учебнику",
    description:
      "Разговорная речь и грамматика, переписка, собеседования, экзамены и переезд. Помогу чувствовать разницу между «правильно» и «так действительно говорят».",
    note: "Объясняю на родном русском",
    tone: "language-card-green",
  },
  {
    icon: "🇬🇧",
    eyebrow: "C1 · учусь и работаю на английском",
    name: "Английский",
    subtitle: "Для учёбы, работы и жизни",
    description:
      "Бизнес-коммуникация, презентации, собеседования, письма и подготовка к экзаменам. Учимся выражать мысли уверенно и звучать естественно.",
    note: "Практика на каждый день",
    tone: "language-card-coral",
  },
  {
    icon: "🇨🇳",
    eyebrow: "Разговорный · HSK 3",
    name: "Мандаринский",
    subtitle: "Спокойный старт с нуля",
    description:
      "Пиньинь, произношение, первые иероглифы и диалоги на каждый день. Преподаю упрощённое письмо, а традиционное разберём, если понадобится.",
    note: "Полгода учился на Тайване",
    tone: "language-card-blue",
  },
];

function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Алексей Беспечный — на главную">
          <span className="brand-monogram">А.</span>
          <span className="brand-name">Алексей Беспечный</span>
        </a>
        <nav className="desktop-nav" aria-label="Разделы сайта">
          <a href="#about">Обо мне</a>
          <a href="#lessons">Направления</a>
          <a href="#format">Формат занятий</a>
          <a href="#contact">Контакты</a>
        </nav>
        <Button asChild size="sm" className="header-cta">
          <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Написать
          </a>
        </Button>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />Языки, на которых говорят</p>
          <h1>
            Немецкий почти
            <br />
            как с носителем.
            <br />
            <span>Объясняю по-русски.</span>
          </h1>
          <p className="hero-description">
            Меня зовут Алексей. Уже больше восьми лет я живу в Австрии и каждый день говорю по-немецки —
            так, как говорят на работе, в университете и за чашкой кофе.
          </p>
          <p className="hero-secondary">А ещё преподаю английский и мандаринский китайский.</p>
          <div className="hero-actions">
            <Button asChild size="lg" className="primary-cta">
              <a href="#contact">
                Записаться на первый урок <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a className="quiet-link" href="#lessons">
              Выбрать язык <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-faces" aria-hidden="true">
              <img src={profilePortrait.url} alt="" />
              <span>DE</span>
              <span>你好</span>
            </div>
            <p><strong>Сначала — живое общение.</strong><br />Знакомство и определение уровня бесплатно</p>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src={portrait.url} alt="Алексей Беспечный, преподаватель языков" />
          <div className="image-caption">
            <span className="caption-marker"><Globe2 aria-hidden="true" /></span>
            <span><strong>Австрия</strong><small>дом и немецкая среда с 2018 года</small></span>
          </div>
          <div className="image-sticker" aria-label="Три языка: немецкий, английский, китайский">
            <span>DE</span><i>·</i><span>EN</span><i>·</i><span>中文</span>
          </div>
        </div>
      </section>

      <div className="fact-ribbon" aria-label="Квалификация и формат">
        <div><strong>8+</strong><span>лет в Австрии</span></div>
        <div><strong>C2</strong><span>немецкий</span></div>
        <div><strong>3</strong><span>языка для занятий</span></div>
        <div className="ribbon-note"><span className="status-dot" />Первое знакомство — бесплатно</div>
      </div>

      <section id="about" className="about-section section-shell">
        <div className="section-intro">
          <p className="eyebrow">Обо мне</p>
          <h2>Язык оживает,<br /><span>когда он вокруг.</span></h2>
          <p className="intro-copy">Учебник объясняет правила. Жизнь — как говорить естественно. Я помогаю увидеть и то, и другое.</p>
          <div className="award-mark">
            <span className="award-symbol"><span aria-hidden="true">✳</span></span>
            <span><strong>Победитель SAG’S MULTI! · 2021</strong><small>Международный конкурс многоязычных ораторов в Австрии</small></span>
          </div>
        </div>
        <div className="about-copy">
          <p className="about-lead">Немецкий — мой главный язык наряду с русским. Я учусь, работаю и каждый день общаюсь на нём в Австрии.</p>
          <p>За эти годы я собрал не только слова, но и контекст: устойчивые выражения, интонации, культуру общения, разницу между тем, что грамматически верно, и тем, что звучит по-настоящему естественно.</p>
          <p>Русский — мой родной язык. Поэтому я объясняю сложную грамматику понятной логикой, а не предлагаю просто запоминать правила.</p>
          <div className="level-row">
            <span><b>🇩🇪</b> Немецкий · C2</span>
            <span><b>🇬🇧</b> Английский · C1</span>
            <span><b>🇨🇳</b> Мандаринский · HSK 3</span>
          </div>
        </div>
      </section>

      <section id="lessons" className="languages-section">
        <div className="section-shell">
          <div className="languages-heading">
            <div>
              <p className="eyebrow">Чем я могу помочь</p>
              <h2>Ваш язык.<br /><span>Ваша цель.</span></h2>
            </div>
            <p className="heading-note">Выберите направление — и вместе превратим «когда-нибудь заговорю» в конкретный следующий шаг.</p>
          </div>
          <div className="language-grid">
            {subjects.map((subject, index) => (
              <article className={`language-card ${subject.tone}`} key={subject.name}>
                <div className="card-topline"><span>{String(index + 1).padStart(2, "0")}</span><span className="language-flag">{subject.icon}</span></div>
                <p className="language-eyebrow">{subject.eyebrow}</p>
                <h3>{subject.name}</h3>
                <p className="language-subtitle">{subject.subtitle}</p>
                <p className="language-description">{subject.description}</p>
                <div className="language-note"><Check aria-hidden="true" />{subject.note}</div>
                <a className="language-link" href="#contact" aria-label={`Записаться на занятие по направлению «${subject.name}»`}>
                  Обсудить занятия <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section section-shell">
        <div className="approach-photo">
          <img src={speakingPhoto.url} alt="Алексей на международном мероприятии в Австрии" loading="lazy" />
          <span className="photo-note">Языки — чтобы быть<br />ближе к людям.</span>
        </div>
        <div className="approach-copy">
          <p className="eyebrow">Почему со мной удобно</p>
          <h2>Больше жизни.<br /><span>Меньше зубрёжки.</span></h2>
          <p className="approach-lead">На каждом уроке есть место вашим целям, вопросам и собственному темпу.</p>
          <ul className="benefit-list">
            {benefits.map((benefit) => <li key={benefit}><span><Check aria-hidden="true" /></span>{benefit}</li>)}
          </ul>
          <a className="text-action" href="https://www.youtube.com/shorts/823NcAUJnYo" target="_blank" rel="noreferrer">
            Посмотреть видео-знакомство <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="format" className="format-section">
        <div className="section-shell format-inner">
          <div className="format-heading">
            <p className="eyebrow">Просто начать</p>
            <h2>Подстроимся<br /><span>под вашу жизнь.</span></h2>
            <p>Никаких поездок и сложных расписаний — встречаемся онлайн там, где вам удобно.</p>
          </div>
          <div className="format-details">
            <div className="format-item"><span className="format-icon"><MonitorPlay aria-hidden="true" /></span><p><strong>Онлайн, откуда угодно</strong><small>Zoom, Telegram или ваш удобный мессенджер</small></p></div>
            <div className="format-item"><span className="format-icon"><UsersRound aria-hidden="true" /></span><p><strong>В удобном составе</strong><small>Один на один или мини-группа до 3 человек</small></p></div>
            <div className="format-item"><span className="format-icon"><Clock3 aria-hidden="true" /></span><p><strong>60–90 минут</strong><small>Подбираем продолжительность под задачу</small></p></div>
            <div className="format-item"><span className="format-icon"><Languages aria-hidden="true" /></span><p><strong>Знакомство бесплатно</strong><small>Определим уровень, цели и план занятий</small></p></div>
          </div>
        </div>
      </section>

      <section className="video-section section-shell" aria-label="Видео Алексея">
        <div className="video-copy">
          <p className="eyebrow">Говорим как есть</p>
          <h2>Можно просто<br /><span>послушать.</span></h2>
          <p>Посмотрите короткое видео или загляните в другие ролики — знакомиться можно в своём темпе.</p>
          <a className="text-action" href="https://www.youtube.com/@sss1de_l/shorts" target="_blank" rel="noreferrer">
            Все видео на YouTube <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="video-preview">
          <iframe
            src="https://www.youtube-nocookie.com/embed/823NcAUJnYo?rel=0"
            title="Видео Алексея о языках"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <footer id="contact" className="contact-section">
        <div className="section-shell contact-inner">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />Ваш следующий шаг</p>
            <h2>Готовы начать?</h2>
            <p>Напишите мне — обсудим вашу цель, определим уровень и составим план. Первая встреча-знакомство бесплатна.</p>
            <Button asChild size="lg" className="contact-cta">
              <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
                Записаться на пробный урок <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="contact-links">
            <a href="https://t.me/+4368181411499" target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle aria-hidden="true" /></span><span><small>Telegram</small><strong>+43 681 814 114 99</strong></span><ArrowUpRight aria-hidden="true" /></a>
            <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle aria-hidden="true" /></span><span><small>WhatsApp</small><strong>+43 681 814 114 99</strong></span><ArrowUpRight aria-hidden="true" /></a>
            <a href="mailto:alekseibespechnyi@outlook.com"><span className="contact-icon"><BookOpenText aria-hidden="true" /></span><span><small>Электронная почта</small><strong>alekseibespechnyi@outlook.com</strong></span><ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <a className="brand-mark footer-brand" href="#home"><span className="brand-monogram">А.</span><span className="brand-name">Алексей Беспечный</span></a>
          <p>Живые языки, живое общение.</p>
          <a href="https://www.youtube.com/@sss1de_l/shorts" target="_blank" rel="noreferrer">YouTube <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}