import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  MessageCircle,
  MonitorPlay,
  UsersRound,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export interface LandingPoint {
  title: string;
  detail: string;
}

export interface FocusedLandingPageContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  topicsHeading: string;
  topics: LandingPoint[];
  reasonsHeading: string;
  reasons: LandingPoint[];
  contactHeading: string;
  contactText: string;
}

const landingLinks = [
  { to: "/shkola-i-vuz", label: "Школа и вуз" },
  { to: "/pereezd-v-es", label: "Переезд в ЕС" },
  { to: "/kitayskiy-yazyk", label: "Мандаринский" },
] as const;

const contactOptions = [
  { href: "https://t.me/+4368181411499", label: "Telegram", icon: MessageCircle },
  { href: "https://wa.me/4368181411499", label: "WhatsApp", icon: MessageCircle },
  { href: "mailto:alekseibespechnyi@outlook.com", label: "Email", icon: ArrowUpRight },
];

const LESSON_PRICE_LABEL = "15 € · 15 $ · 15 USDT";

export function FocusedLandingPage({ content }: { content: FocusedLandingPageContent }) {
  return (
    <main className="focused-landing">
      <header className="focused-header section-shell">
        <Link className="brand-mark" to="/" aria-label="Алексей Беспечный — главная">
          <span className="brand-monogram">А.</span>
          <span className="brand-name">Алексей Беспечный</span>
        </Link>
        <nav className="focused-nav" aria-label="Направления занятий">
          <Link to="/" activeOptions={{ exact: true }}>Главная</Link>
          {landingLinks.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>
        <Button asChild size="sm" className="header-cta">
          <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Написать
          </a>
        </Button>
      </header>

      <section className="focused-hero section-shell">
        <div className="focused-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{content.eyebrow}</p>
          <h1>{content.heading}</h1>
          <p className="focused-introduction">{content.introduction}</p>
          <div className="focused-hero-actions">
            <Button asChild size="lg" className="primary-cta">
              <a href="#landing-contact">
                Записаться на бесплатную встречу <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <p className="focused-free-note"><Check aria-hidden="true" /> Первое знакомство бесплатно</p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-amber-50/90 px-3 py-1 font-medium text-neutral-900">
                <Wallet className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Занятие: {LESSON_PRICE_LABEL}
              </span>
            </div>
          </div>
        </div>
        <figure className="focused-visual">
          <img src={content.image} alt={content.imageAlt} fetchPriority="high" />
          <figcaption><span className="status-dot" />{content.imageCaption}</figcaption>
        </figure>
      </section>

      <section className="focused-topics-band" aria-labelledby="focused-topics-heading">
        <div className="section-shell focused-topics-layout">
          <div className="focused-section-heading">
            <p className="eyebrow">По вашей задаче</p>
            <h2 id="focused-topics-heading">{content.topicsHeading}</h2>
          </div>
          <div className="focused-topic-list">
            {content.topics.map((point, index) => (
              <article className="focused-topic" key={point.title}>
                <span className="focused-topic-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell focused-reasons" aria-labelledby="focused-reasons-heading">
        <div className="focused-section-heading">
          <p className="eyebrow">Как проходят занятия</p>
          <h2 id="focused-reasons-heading">{content.reasonsHeading}</h2>
        </div>
        <div className="focused-reasons-list">
          {content.reasons.map((point) => (
            <article className="focused-reason" key={point.title}>
              <span className="focused-reason-icon"><Check aria-hidden="true" /></span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="landing-contact" className="focused-format" aria-labelledby="focused-contact-heading">
        <div className="section-shell focused-format-layout">
          <div className="focused-contact-copy">
            <p className="eyebrow">Формат и контакты</p>
            <h2 id="focused-contact-heading">{content.contactHeading}</h2>
            <p>{content.contactText}</p>
            <p className="mt-2 text-sm font-medium text-neutral-900">
              Стоимость занятия: <strong>15 €</strong>, <strong>15 $</strong> или <strong>15 USDT</strong>. Первая встреча-знакомство — бесплатно.
            </p>
            <Button asChild size="lg" className="focused-contact-cta">
              <a href="https://wa.me/4368181411499" target="_blank" rel="noreferrer">
                Записаться на пробный урок <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <div className="focused-contact-links" aria-label="Контакты Алексея">
              {contactOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <a key={option.label} href={option.href} target={option.href.startsWith("mailto:") ? undefined : "_blank"} rel={option.href.startsWith("mailto:") ? undefined : "noreferrer"}>
                    <Icon aria-hidden="true" />{option.label}<ArrowUpRight aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <p className="focused-phone">+43 681 814 114 99 · alekseibespechnyi@outlook.com</p>
          </div>
          <div className="focused-format-details">
            <div className="focused-format-item">
              <span><MonitorPlay aria-hidden="true" /></span>
              <p><strong>Онлайн</strong><small>Zoom, Telegram или другой удобный мессенджер</small></p>
            </div>
            <div className="focused-format-item">
              <span><UsersRound aria-hidden="true" /></span>
              <p><strong>Индивидуально или мини-группа</strong><small>В группе — до 3 человек</small></p>
            </div>
            <div className="focused-format-item">
              <span><Clock3 aria-hidden="true" /></span>
              <p><strong>60–90 минут · {LESSON_PRICE_LABEL}</strong><small>Продолжительность подбираем под задачу</small></p>
            </div>
            <div className="focused-format-item">
              <span><Check aria-hidden="true" /></span>
              <p><strong>Первая встреча бесплатно</strong><small>Обсудим цель, уровень и план занятий</small></p>
            </div>
          </div>
        </div>
      </section>

      <footer className="section-shell focused-footer">
        <Link className="brand-mark" to="/" aria-label="Алексей Беспечный — на главную">
          <span className="brand-monogram">А.</span>
          <span className="brand-name">Алексей Беспечный</span>
        </Link>
        <nav aria-label="Все страницы">
          <Link to="/">Главная</Link>
          {landingLinks.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}