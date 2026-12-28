import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CallBar, CallButton, MessengerButtons, SiteHeader } from "@/components/SiteChrome";
import VrejStrip from "@/components/VrejStrip";
import { getDictionary } from "@/lib/dictionaries";
import { GALLERY } from "@/lib/gallery";
import { OG_LOCALE, hasLocale, languageAlternates, localePath, type Locale } from "@/lib/i18n";
import { AREAS } from "@/lib/landing/areas";
import { CHISINAU_SLUG, chisinauFaq, getChisinauCopy, type ChisinauCopy } from "@/lib/landing/chisinau";
import { PHONE_E164, PHONE_LOCAL, SITE_NAME, SITE_URL, links, OG_IMAGE } from "@/lib/site";

// Chișinău campaign page (/evacuator/chisinau): one call to action, no section menu, no links away.

async function load(params: PageProps<"/[lang]/evacuator/chisinau">["params"]) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { lang, t: getDictionary(lang), c: getChisinauCopy(lang) };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/evacuator/chisinau">): Promise<Metadata> {
  const { lang, c } = await load(params);
  const path = localePath(lang, CHISINAU_SLUG);
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: path, languages: languageAlternates(CHISINAU_SLUG) },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      title: c.title,
      description: c.description,
      images: [OG_IMAGE],
    },
  };
}

function buildJsonLd(lang: Locale, c: ChisinauCopy, faq: { q: string; a: string }[]) {
  const url = new URL(localePath(lang, CHISINAU_SLUG), SITE_URL).href;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: c.h1.join(" "),
      description: c.description,
      url,
      inLanguage: lang,
      serviceType: "Towing",
      provider: {
        "@type": "AutomotiveBusiness",
        "@id": `${SITE_URL}/#business`,
        name: SITE_NAME,
        url: SITE_URL,
        telephone: PHONE_E164,
        sameAs: [links.facebook],
      },
      areaServed: { "@type": "City", name: "Chișinău" },
      offers: {
        "@type": "Offer",
        priceSpecification: { "@type": "PriceSpecification", minPrice: 250, priceCurrency: "MDL" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export default async function ChisinauPage({ params }: PageProps<"/[lang]/evacuator/chisinau">) {
  const { lang, t, c } = await load(params);
  const faq = chisinauFaq(c, t);
  // Each sector and suburb links to its own page. Sectors in Romanian alphabetical order in every language,
  // as in the design; suburbs in the order of AREAS.
  const toLink = (a: (typeof AREAS)[number]) => ({ href: localePath(lang, a.slug), name: a.copy[lang].name });
  const sectors = AREAS.filter((a) => a.sector)
    .sort((a, b) => a.copy.ro.name.localeCompare(b.copy.ro.name, "ro"))
    .map(toLink);
  const suburbs = AREAS.filter((a) => !a.sector).map(toLink);
  // Sunset tow, delivered at night, the flatbed — the first three photos of the home gallery.
  const [big, tall, small] = GALLERY.slice(0, 3).map((g, i) => ({ ...g, caption: t.gallery.items[i].title }));

  return (
    <>
      <SiteHeader lang={lang} t={t} slug={CHISINAU_SLUG} minimal />

      <main>
        <section className="ch-hero">
          <div className="container ch-hero-inner">
            <div className="ch-hero-main">
              <h1 className="display ch-hero-title">
                {c.h1[0]}
                <br />
                <span className="accent">{c.h1[1]}</span>
                <br />
                {c.h1[2]}
              </h1>
              <p className="ch-hero-lead">
                {c.lead[0]}
                <strong>{c.lead[1]}</strong>
                {c.lead[2]}
                <strong>{c.lead[3]}</strong>
              </p>
              <CallButton t={t} />
              <div className="ch-message">
                <div>
                  <div className="ch-message-title">{t.call.messageTitle}</div>
                  <div className="ch-message-hint">{t.call.messageHint}.</div>
                </div>
                <div className="ch-message-buttons">
                  <MessengerButtons />
                </div>
              </div>
            </div>
          </div>
          <div className="ch-hero-photo">
            <Image
              src="/images/hero-night.jpg"
              alt={c.heroAlt}
              fill
              preload
              sizes="(min-width: 1000px) 52vw, 100vw"
              style={{ objectPosition: "center 55%" }}
            />
          </div>
        </section>

        <section className="ch-stats" aria-label={t.servicesLabel}>
          <ul className="container ch-stats-grid">
            {c.stats.map((s) => (
              <li key={s.value} className="ch-stat">
                <span className={`display ch-stat-value${s.accent ? " accent" : ""}`}>{s.value}</span>
                <span className="ch-stat-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="container ch-section ch-when">
          <h2 className="display ch-title ch-when-title">{c.whenTitle}</h2>
          <div className="ch-when-featured">
            <figure className="tile ch-when-photo">
              <Image
                src={GALLERY[3].src}
                alt={t.gallery.items[3].title}
                fill
                sizes="(min-width: 1000px) 45vw, 100vw"
                style={{ objectPosition: GALLERY[3].pos }}
              />
            </figure>
            <h3 className="display ch-item-title">{c.whenFeatured.title}</h3>
            <p className="ch-item-text">{c.whenFeatured.text}</p>
          </div>
          <ul className="ch-when-list">
            {c.whenItems.map((w) => (
              <li key={w.title}>
                <h3 className="display ch-item-title">{w.title}</h3>
                <p className="ch-item-text">{w.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container ch-gallery" aria-labelledby="ch-gallery-title">
          {[big, tall].map((g, i) => (
            <figure key={g.src} className={`tile ${i === 0 ? "ch-gallery-big" : "ch-gallery-tall"}`}>
              <Image
                src={g.src}
                alt={g.caption}
                fill
                sizes={i === 0 ? "(min-width: 760px) 45vw, 100vw" : "(min-width: 760px) 22vw, 100vw"}
                style={{ objectPosition: g.pos }}
              />
              <figcaption className="display ch-chip">{g.caption}</figcaption>
            </figure>
          ))}
          <div className="ch-gallery-side">
            <h2 id="ch-gallery-title" className="display ch-title">
              {t.gallery.title}
            </h2>
            <figure className="tile ch-gallery-small">
              <Image
                src={small.src}
                alt={small.caption}
                fill
                sizes="(min-width: 760px) 26vw, 100vw"
                style={{ objectPosition: small.pos }}
              />
              <figcaption className="display ch-chip">{small.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="ch-price">
          <div className="container">
            <h2 className="subdisplay ch-price-eyebrow">{c.priceEyebrow}</h2>
            <p className="display ch-price-value">
              {c.pricePrefix} <span className="accent">{c.priceValue}</span>
            </p>
            <p className="ch-price-text">{c.priceText}</p>
          </div>
        </section>

        <section className="container ch-section ch-zones">
          <h2 className="display ch-title">{c.zonesTitle}</h2>
          <div className="ch-zones-grid">
            <div>
              <h3 className="ch-label">{c.sectorsLabel}</h3>
              <ul className="ch-sectors">
                {sectors.map((s) => (
                  <li key={s.href} className="display">
                    <a href={s.href}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="ch-label">{c.suburbsLabel}</h3>
              <ul className="ch-suburbs">
                {suburbs.map((s) => (
                  <li key={s.href}>
                    <a href={s.href}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="container ch-section ch-faq">
          <h2 className="display ch-title">{c.faqTitle}</h2>
          <div className="faq-list">
            {faq.map((f, i) => (
              <details key={f.q} className="faq-item" open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container ch-final">
          <p className="display ch-final-title">
            <span className="ch-final-part">{c.finalLine}</span>{" "}
            <span className="ch-final-part accent">{c.finalAccent}</span>
          </p>
          <CallButton t={t} />
        </section>
      </main>

      <footer className="ch-footer">
        <div className="container ch-footer-legal">
          <VrejStrip thickness={28} className="ch-footer-strip" />
          <span>
            © 2026 {SITE_NAME} · {t.footer.city}
          </span>
          <a href={links.tel}>{PHONE_LOCAL}</a>
        </div>
      </footer>

      <CallBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(lang, c, faq)).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
