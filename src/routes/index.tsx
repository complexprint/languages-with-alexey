import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Check,
  Clock3,
  Globe2,
  GraduationCap,
  Languages,
  MessageCircle,
  MonitorPlay,
  PlaneTakeoff,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ArticleTeaserSection, editorialArticles } from "@/components/article-links";

const faqItems = [
  {
    "question": "Сколько длится и сколько стоит занятие?",
    "answer": "60 или 90 минут на ваш выбор: 15 € за 60 минут или 22 € за 90 минут."
  },
  {
    "question": "Как проходит бесплатное знакомство?",
    "answer": "Первая встреча-знакомство бесплатна: определим ваш уровень, обсудим цели и составим план занятий."
  },
  {
    "question": "Можно ли оплатить в рублях или USDT?",
    "answer": "Да, оплата в рублях или USDT по курсу — уточняйте на знакомстве."
  },
  {
    "question": "К каким экзаменам вы готовите?",
    "answer": "По немецкому — TestDaF, ÖSD, Goethe-Zertifikat, DSH и telc Deutsch. По английскому — IELTS и TOEFL, по китайскому — HSK 1–3."
  },
  {
    "question": "Как проходит онлайн-занятие?",
    "answer": "В Zoom, Telegram или другом удобном мессенджере. Один на один или в мини-группе до 3 человек."
  },
  {
    "question": "Подойдут ли занятия, если я начинаю с нуля?",
    "answer": "Да. Я объясняю по-русски, поэтому начать можно с нуля: на знакомстве определим уровень и подберём комфортный темп."
  },
  {
    "question": "В каком часовом поясе вы работаете?",
    "answer": "Я живу в Австрии (CET/CEST) и работаю с учениками из России, Казахстана, Европы и СНГ — подстроюсь под ваш часовой пояс."
  }
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Репетитор по немецкому онлайн — Алексей Беспечный" },
      {
        name: "description",
        content:
          "Немецкий онлайн с преподавателем из Австрии (C2). Подготовка к TestDaF, ÖSD, Goethe и DSH, переезд в Германию и Австрию, разговорная практика. Объясняю по-русски. Первое знакомство бесплатно.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Алексей Беспечный" },
      { name: "theme-color", content: "#0f172a" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Алексей Беспечный — Живой немецкий" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:url", content: "https://alexey-deutsch.ru/" },
      { property: "og:title", content: "Репетитор по немецкому онлайн — живой язык из Австрии" },
      {
        property: "og:description",
        content:
          "Немецкий с опытом жизни в Австрии. Подготовка к TestDaF, ÖSD, Goethe, DSH. Переезд, экзамены, свободная речь. Объясняю по-русски. Первое знакомство бесплатно.",
      },
      { property: "og:image", content: "https://alexey-deutsch.ru/aleksei-portrait.jpeg" },
      { property: "og:image:alt", content: "Алексей Беспечный — преподаватель немецкого, Австрия" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Репетитор по немецкому онлайн — живой язык из Австрии" },
      {
        name: "twitter:description",
        content:
          "Немецкий с опытом жизни в Австрии. TestDaF, ÖSD, Goethe, переезд. Объясняю по-русски. Первое знакомство бесплатно.",
      },
      { name: "twitter:image", content: "https://alexey-deutsch.ru/aleksei-portrait.jpeg" },
    ],
    links: [{ rel: "canonical", href: "https://alexey-deutsch.ru/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Алексей Беспечный",
          jobTitle: "Преподаватель немецкого языка",
          description:
            "Репетитор по немецкому онлайн из Австрии. Подготовка к TestDaF, ÖSD, Goethe, DSH. Немецкий C2.",
          url: "https://alexey-deutsch.ru/",
          image: "https://alexey-deutsch.ru/aleksei-portrait.jpeg",
          email: "mailto:alekseibespechnyi@outlook.com",
          sameAs: [
            "https://www.youtube.com/@sss1de_l/shorts",
            "https://t.me/+4368181411499",
          ],
          knowsLanguage: ["ru", "de", "en", "zh"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Репетитор по немецкому языку онлайн",
          provider: {
            "@type": "Person",
            name: "Алексей Беспечный",
            url: "https://alexey-deutsch.ru/",
          },
          areaServed: ["RU", "KZ", "UA", "BY", "DE", "AT"],
          description:
            "Подготовка к TestDaF, ÖSD, Goethe-Zertifikat и DSH, разговорный немецкий, немецкий для переезда в Германию и Австрию.",
          offers: {
            "@type": "Offer",
            price: "15",
            priceCurrency: "EUR",
            url: "https://alexey-deutsch.ru/",
            description: "Занятие 60 минут. Первое знакомство — бесплатно.",
            availability: "https://schema.org/InStock",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

const directionRoutes = [
  {
    to: "/shkola-i-vuz" as const,
    icon: GraduationCap,
    title: "Немецкий и английский для школы и вуза",
    hint: "Домашка, контрольные, подготовка к Goethe и IELTS. Логика вместо зубрёжки.",
  },
  {
    to: "/pereezd-v-es" as const,
    icon: PlaneTakeoff,
    title: "Немецкий для переезда в Германию и Австрию",
    hint: "Подготовка к TestDaF, ÖSD и DSH, адаптация к местной речи, собеседование и быт.",
  },
  {
    to: "/kitayskiy-yazyk" as const,
    icon: Sparkles,
    title: "Основы мандаринского китайского",
    hint: "Пиньинь, тоны, иероглифы, HSK 1–3. Старт с нуля.",
  },
];

const benefits = [
  {
    lead: "Готовлю к реалиям, а не к учебнику.",
    detail:
      "Уже на уроках вы слышите живую речь: темп, акценты, обороты и сленг. Приехав в Германию, Австрию или Швейцарию, вы понимаете людей, а не удивляетесь, что в жизни всё звучит иначе.",
  },
  {
    lead: "Объясняю по-русски — понятно с первого урока.",
    detail: "Разбираем логику языка, а не зубрим правила на чужом языке.",
  },
  {
    lead: "Программа под вашу цель: экзамен, переезд, работа.",
    detail:
      "Под каждую задачу подбираю план и материалы — от подготовки к TestDaF, ÖSD и Goethe до разговорного немецкого для работы.",
  },
  {
    lead: "Практика с первых минут.",
    detail: "Сразу говорим, а не повторяем фразы за учебником. Язык учится в разговоре.",
  },
  {
    lead: "Без страха ошибок.",
    detail:
      "Ошибаться нормально и необходимо: говорим, исправляемся и говорим лучше — без осуждения и давления.",
  },
];

const learnedGerman = [
  "Чёткий, медленный Hochdeutsch с идеальной артикуляцией",
  "Тексты и диалоги из учебника, где говорят «по правилам»",
  "Слова и обороты, которые правильные, но почти не звучат в речи",
  "Преподаватель, который учил язык в вузе, а не жил в среде",
];

const spokenGerman = [
  "Быстрый темп, проглатывание окончаний, слитная речь",
  "Региональные акценты: баварский, австрийский, швейцарский",
  "Живые обороты и сленг, которых нет в словаре",
  "То, как немцы и австрийцы реально строят фразы",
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

const education = [
  {
    dates: "10.2023 — 06.2026",
    name: "Бакалавриат, FH OÖ · Штайр",
    logo: "/FHoo_logo.png",
    logoAlt: "Логотип FH OÖ",
    description:
      "Обучение полностью на английском: деловая коммуникация и презентации. Практические кейсы и проекты с voestalpine и Nimbuscloud; навыки продаж на базе подготовки в области мехатроники.",
  },
  {
    dates: "09.2024 — 02.2025",
    name: "Providence University · Тайвань",
    logo: "/providence-university-logo.png",
    logoAlt: "Эмблема Providence University",
    description: "Семестр по обмену с углублённым изучением китайского языка и культуры.",
  },
  {
    dates: "09.2018 — 06.2023",
    name: "HAK · Оберварт",
    logo: "/HAK.svg",
    logoAlt: "Логотип HAK",
    description:
      "Диплом Matura, специализация в управлении предприятием и менеджменте. Высокие результаты по основным предметам, включая предпринимательство, менеджмент и испанский язык.",
  },
];

function DirectionQuickBar() {
  return (
    <nav
      aria-label="Выберите направление"
      className="mx-auto my-6 max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-black/10 bg-amber-50/70 p-4 shadow-xs backdrop-blur-xs sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
            Выберите направление
          </span>
          <span className="text-xs text-neutral-500">
            Отдельные страницы под конкретную задачу
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {directionRoutes.map(({ to, icon: Icon, title, hint }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start justify-between gap-3 rounded-xl border border-black/10 bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-neutral-900/30 hover:shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-white transition group-hover:bg-emerald-700">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-semibold leading-snug text-neutral-900 group-hover:text-emerald-800">
                    {title}
                  </div>
                  <div className="mt-0.5 text-xs text-neutral-600">{hint}</div>
                </div>
              </div>
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Алексей Беспечный — на главную">
          <span className="brand-monogram">А.</span>
          <span className="brand-name">Алексей Беспечный</span>
        </a>
        <nav className="desktop-nav" aria-label="Разделы сайта">
          <a href="#german-in-life">Живой немецкий</a>
          <a href="#about">Обо мне</a>
          <a href="#lessons">Направления</a>
          <a href="#format">Формат занятий</a>
          <a href="#faq">Вопросы</a>
          <Link to="/zametki">Заметки</Link>
          <a href="#contact">Контакты</a>
        </nav>
        <Button asChild size="sm" className="header-cta">
          <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Записаться
          </a>
        </Button>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <h1 className="hero-seo-title"><span className="eyebrow-dot" />Репетитор по немецкому онлайн — живой язык из Австрии</h1>
          <p className="hero-title">
            Немецкий почти
            <br />
            как с носителем.
            <br />
            <span>Объясняю по-русски.</span>
          </p>
          <p className="hero-description">
            Меня зовут Алексей. Больше восьми лет живу в Австрии и каждый день говорю по-немецки — на
            работе, в университете и за чашкой кофе. Помогаю заговорить свободно, сдать TestDaF, ÖSD и
            Goethe, подготовиться к переезду в Германию и Австрию. Объясняю по-русски — понятно с первого урока.
          </p>
          <p className="hero-secondary">А ещё преподаю английский (IELTS, TOEFL) и китайский (HSK 1–3).</p>
          <div className="hero-actions">
            <Button asChild size="lg" className="primary-cta">
              <a href="#contact">
                Записаться на бесплатное знакомство <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a className="quiet-link" href="https://www.youtube.com/shorts/823NcAUJnYo" target="_blank" rel="noreferrer">
              Смотреть видео-знакомство <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-faces" aria-hidden="true">
              <img src="/aleksei-profile.jpeg" alt="" />
              <span>DE</span>
              <span>你好</span>
            </div>
            <p><strong>Сначала — живое общение.</strong><br />Знакомство и определение уровня бесплатно</p>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="/aleksei-portrait.jpeg" alt="Алексей Беспечный — репетитор по немецкому онлайн, Австрия" />
          <div className="image-caption">
            <span className="caption-marker"><Globe2 aria-hidden="true" /></span>
            <span><strong>Австрия</strong><small>с 2018 года</small></span>
          </div>
          <div className="image-sticker" aria-label="Три языка: немецкий, английский, китайский">
            <span>DE</span><i>·</i><span>EN</span><i>·</i><span>中文</span>
          </div>
        </div>
      </section>

      <div className="fact-ribbon" aria-label="Квалификация и формат">
        <div><strong>8+</strong><span>лет в среде</span></div>
        <div><strong>C2</strong><span>немецкий</span></div>
        <div><strong>15 €</strong><span>/ 60 мин</span></div>
        <div className="ribbon-note"><span className="status-dot" />Знакомство — бесплатно</div>
      </div>

      <DirectionQuickBar />

      <section id="german-in-life" className="reality-section">
        <div className="section-shell">
          <div className="reality-heading">
            <p className="eyebrow">Главная мысль</p>
            <h2>Учебный немецкий <span>≠</span> живой немецкий</h2>
            <p>
              Вы годами учили немецкий в России, Казахстане или Украине, сдавали тесты и читали тексты —
              а потом приезжаете в Германию, Австрию или Швейцарию и почти ничего не понимаете. Это не
              ваша вина: так проявляется разрыв между языком по программе и тем, как люди говорят в жизни.
            </p>
            <p className="reality-example">
              Учебник: <em>«Wie geht es Ihnen?»</em> → В жизни: <em>«Na, wie geht's?»</em> — а в Австрии
              часто <em>«Wie geht's da?»</em>
            </p>
          </div>
          <div className="reality-columns">
            <div className="reality-column">
              <h3><span aria-hidden="true">×</span> Как учили дома</h3>
              <ul>
                {learnedGerman.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="reality-column reality-column-live">
              <h3><span aria-hidden="true">✓</span> Как говорят в жизни</h3>
              <ul>
                {spokenGerman.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section section-shell">
        <div className="section-intro">
          <p className="eyebrow">Обо мне</p>
          <h2>Язык оживает,<br /><span>когда он вокруг.</span></h2>
          <p className="intro-copy">Учебник объясняет правила. Жизнь — как говорить естественно. Я помогаю увидеть и то, и другое.</p>
          <div className="award-feature">
            <img className="award-photo" src="/sagsmulti1.jpg" alt="Алексей на конкурсе SAG’S MULTI! в Австрии" loading="lazy" />
            <div className="award-copy">
              <span className="award-symbol" aria-hidden="true">✳</span>
              <span>
                <strong>Победитель SAG’S MULTI! · 2021</strong>
                <small>Международный конкурс многоязычных ораторов в Австрии</small>
                <a className="award-interview" href="https://burgenland.orf.at/stories/3125033/" target="_blank" rel="noreferrer">
                  Интервью после победы <ArrowUpRight aria-hidden="true" />
                </a>
              </span>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <p className="about-lead">Немецкий — мой главный язык наряду с русским. Я учусь, работаю и каждый день общаюсь на нём в Австрии.</p>
          <p>За эти годы я собрал не только слова, но и контекст: устойчивые выражения, интонации, культуру общения, разницу между тем, что грамматически верно, и тем, что звучит по-настоящему естественно.</p>
          <p>Русский — мой родной язык. Поэтому я объясняю сложную грамматику понятной логикой, а не предлагаю просто запоминать правила.</p>
          <p>Я преподаю, потому что сам приехал в Австрию с хорошим учебным немецким — и месяцами ловил себя на том, что не понимаю окружающих. Не хочу, чтобы вы это повторяли.</p>
          <div className="level-row">
            <span><b>🇩🇪</b> Немецкий · C2</span>
            <span><b>🇬🇧</b> Английский · C1</span>
            <span><b>🇨🇳</b> Мандаринский · HSK 3</span>
          </div>
        </div>
        <div className="education-section">
          <div className="education-heading">
            <p className="eyebrow">Образование</p>
            <h3>Учёба и международный опыт</h3>
          </div>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-entry" key={item.name}>
                <div className="education-logo">
                  <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                </div>
                <div className="education-entry-copy">
                  <p className="education-date">{item.dates}</p>
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <figure className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xs">
            <img
              src="/bakalavr.jpg"
              alt="Алексей во время обучения на бакалавриате в Австрии"
              loading="lazy"
              className="max-h-[460px] w-full object-cover"
            />
            <figcaption className="flex items-center gap-2 border-t border-black/5 px-4 py-3 text-sm text-neutral-700">
              <span className="status-dot" />
              <span>Учёба и защита проектов в Австрии (FH OÖ · Штайр)</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="lessons" className="languages-section">
        <div className="section-shell">
          <div className="languages-heading">
            <div>
              <p className="eyebrow">Чем я могу помочь</p>
              <h2>Ваш язык.<br /><span>Ваша цель.</span></h2>
            </div>
            <p className="heading-note">Выберите язык или сразу перейдите на страницу под вашу задачу.</p>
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
                <a className="language-link" href="#contact" aria-label={`Записаться на бесплатное знакомство по направлению «${subject.name}»`}>
                  Записаться на бесплатное знакомство <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-black/10 bg-white/90 p-5 sm:p-6">
            <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-lg font-semibold text-neutral-900">Выберите направление</h3>
              <p className="text-sm text-neutral-600">
                Подробная программа и фокус под каждую цель:
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {directionRoutes.map(({ to, title, hint }) => (
                <Link
                  key={to}
                  to={to}
                  className="group flex flex-col justify-between rounded-xl border border-black/10 bg-neutral-50/70 p-4 transition hover:border-neutral-900/30 hover:bg-white hover:shadow-xs"
                >
                  <div>
                    <div className="text-sm font-semibold text-neutral-900 group-hover:text-emerald-800">
                      {title}
                    </div>
                    <p className="mt-1 text-xs text-neutral-600">{hint}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-neutral-800">
                    Открыть страницу <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ArticleTeaserSection />

      <section className="approach-section section-shell">
        <div className="approach-photo">
          <img src="/aleksei-speaking.jpg" alt="Алексей на международном мероприятии в Австрии" loading="lazy" />
          <span className="photo-note">Языки — чтобы быть<br />ближе к людям.</span>
        </div>
        <div className="approach-copy">
          <p className="eyebrow">Почему со мной удобно</p>
          <h2>Больше жизни.<br /><span>Меньше зубрёжки.</span></h2>
          <p className="approach-lead">На каждом уроке есть место вашим целям, вопросам и собственному темпу.</p>
          <ul className="benefit-list">
            {benefits.map((benefit) => (
              <li key={benefit.lead}>
                <span><Check aria-hidden="true" /></span>
                <p><strong>{benefit.lead}</strong> {benefit.detail}</p>
              </li>
            ))}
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
            <p>Никаких поездок и сложных расписаний — встречаемся онлайн там, где вам удобно. Работаю с учениками из России, Казахстана, Европы и СНГ — подстроюсь под ваш часовой пояс.</p>
          </div>
          <div className="format-details">
            <div className="format-item">
              <span className="format-icon"><MonitorPlay aria-hidden="true" /></span>
              <p><strong>Онлайн, откуда угодно</strong><small>Zoom, Telegram или ваш удобный мессенджер</small></p>
            </div>
            <div className="format-item">
              <span className="format-icon"><UsersRound aria-hidden="true" /></span>
              <p><strong>В удобном составе</strong><small>Один на один или мини-группа до 3 человек</small></p>
            </div>
            <div className="format-item">
              <span className="format-icon"><Clock3 aria-hidden="true" /></span>
              <p><strong>60 или 90 минут</strong><small>15 € / 60 мин · 22 € / 90 мин</small></p>
            </div>
            <div className="format-item">
              <span className="format-icon"><Languages aria-hidden="true" /></span>
              <p><strong>Знакомство бесплатно</strong><small>Определение уровня, целей и плана</small></p>
            </div>
          </div>
        </div>
      </section>

      <section className="video-section section-shell" aria-label="Видео Алексея">
        <div className="video-copy">
          <p className="eyebrow">Говорим как есть</p>
          <h2>Посмотрите, как я<br /><span>говорю по-немецки.</span></h2>
          <p>Короткое видео — познакомимся в вашем темпе.</p>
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

      <section id="faq" className="faq-section section-shell" aria-labelledby="faq-heading">
        <div className="faq-heading">
          <p className="eyebrow">Вопросы</p>
          <h2 id="faq-heading">Частые<br /><span>вопросы.</span></h2>
        </div>
        <div className="faq-list">
          {faqItems.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer id="contact" className="contact-section">
        <div className="section-shell contact-inner">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />Ваш следующий шаг</p>
            <h2>Готовы заговорить по-немецки?</h2>
            <p>
              <strong>15 € / 60 мин · 22 € / 90 мин.</strong> Первая встреча-знакомство — бесплатно: обсудим
              цель, определим уровень и составим план.
            </p>
            <Button asChild size="lg" className="contact-cta">
              <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
                Записаться на бесплатное знакомство <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="contact-links">
            <a href="https://t.me/+4368181411499" target="_blank" rel="noreferrer">
              <span className="contact-icon"><MessageCircle aria-hidden="true" /></span>
              <span><small>Telegram</small><strong>+43 681 814 114 99</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
              <span className="contact-icon"><MessageCircle aria-hidden="true" /></span>
              <span><small>WhatsApp</small><strong>+43 681 814 114 99</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="mailto:alekseibespechnyi@outlook.com">
              <span className="contact-icon"><BookOpenText aria-hidden="true" /></span>
              <span><small>Электронная почта</small><strong>alekseibespechnyi@outlook.com</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <nav className="section-shell footer-landing-links" aria-label="Занятия для разных целей">
          <p>Специализированные страницы</p>
          <Link to="/shkola-i-vuz">Немецкий и английский для школы и вуза</Link>
          <Link to="/pereezd-v-es">Немецкий для переезда в ЕС</Link>
          <Link to="/kitayskiy-yazyk">Основы мандаринского китайского</Link>
        </nav>
        <nav className="section-shell footer-articles-links" aria-label="Статьи о языках">
          <p>Заметки о языках</p>
          <Link to="/zametki">Все заметки</Link>
          {editorialArticles.map((article) => (
            <Link key={article.to} to={article.to}>{article.label}</Link>
          ))}
        </nav>
        <div className="section-shell footer-bottom">
          <a className="brand-mark footer-brand" href="#home">
            <span className="brand-monogram">А.</span>
            <span className="brand-name">Алексей Беспечный</span>
          </a>
          <p>Австрия, CET/CEST · работаю с учениками по всему миру</p>
          <a href="https://www.youtube.com/@sss1de_l/shorts" target="_blank" rel="noreferrer">
            YouTube <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}