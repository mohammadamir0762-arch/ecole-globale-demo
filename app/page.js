import Image from "next/image";
import { SITE, PHONE, PHONE_LINK, nav, hero, pillars, life, testimonials, news, universities, faqs } from "./data";

const url = (path) => `${SITE}${path}`;

// FIX: no structured data before. School + FAQ schema helps rich results and local SEO.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["School", "EducationalOrganization"],
      "@id": `${SITE}/#school`,
      name: "Ecole Globale International Girls' School",
      url: `${SITE}/`,
      logo: "https://res.cloudinary.com/dzpi2dpkl/image/upload/f_auto,q_auto/v1782451714/payload-media/logo-1_1782451714869.png",
      image: "https://res.cloudinary.com/dzpi2dpkl/image/upload/f_auto,q_auto,w_1200,h_630,c_fill,g_auto/v1782724493/payload-media/hero-slider_1782724491296.jpg",
      description: "All-girls boarding school in Dehradun offering CBSE and Cambridge (CIE) curricula.",
      telephone: "+91-9557291888",
      address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressRegion: "Uttarakhand", addressCountry: "IN" },
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Ecole Globale", publisher: { "@id": `${SITE}/#school` } },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

function Hero() {
  // FIX: only the hero (LCP) image is loaded eagerly with high priority; every other image is lazy.
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image src={hero.src} alt={hero.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="hero-img" />
      <div className="hero-overlay">
        <p className="eyebrow">Admissions 2027-28 open</p>
        {/* FIX: the page had no H1 */}
        <h1 id="hero-title">Best Girls’ Boarding School in Dehradun</h1>
        <p className="hero-sub">CBSE &amp; Cambridge curricula · Safe residential campus in the Doon Valley</p>
        <div className="btn-row">
          <a className="btn btn-primary" href={url("/admission/online-application-process")}>Apply Online</a>
          <a className="btn btn-ghost" href={PHONE_LINK}>Book a Campus Tour</a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="demo-bar" role="note">
        Assignment demo: a speed &amp; SEO optimised rebuild of the Ecole Globale home page. Not the official website —{" "}
        <a href={SITE}>visit ecoleglobale.com</a>
      </div>

      {/* Close the no-JS menu on outside click or Esc (tiny inline script, no framework code) */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.addEventListener('click',function(e){var m=document.querySelector('.menu');if(m&&m.open&&!m.contains(e.target))m.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=document.querySelector('.menu');if(m&&m.open){m.open=false;m.querySelector('summary').focus()}}});",
        }}
      />

      <header className="site-header">
        {/* Menu works without JavaScript */}
        <details className="menu">
          <summary aria-label="Open menu">
            <span className="burger" aria-hidden="true" />
          </summary>
          <nav aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.href}><a href={url(n.href)}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
        </details>
        <a className="brand" href="/">
          <span className="brand-name">Ecole Globale</span>
          <span className="brand-sub">International Girls’ School</span>
        </a>
        <a className="btn btn-call" href={PHONE_LINK} aria-label={`Call ${PHONE}`}>Call</a>
      </header>

      <main>
        <Hero />

        <section className="section intro" aria-labelledby="welcome">
          <p className="eyebrow">Welcome to</p>
          <h2 id="welcome">Ecole Globale International Girls’ School</h2>
          <p className="lead">
            India’s leading all-girls residential school offers a truly transformative boarding experience where academic
            rigour, exceptional mentorship, global exposure and holistic education empower every girl to realise her
            fullest potential.
          </p>
        </section>

        <section className="section" aria-labelledby="why">
          <h2 id="why">Why Choose Our Girls’ Boarding School</h2>
          <div className="grid cards">
            {pillars.map((p) => (
              <article className="card" key={p.title}>
                <div className="media ratio-16-9">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1100px) 360px, (min-width: 700px) 45vw, 92vw" />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <a href={url(p.href)}>{p.cta} <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section alt" aria-labelledby="life">
          <h2 id="life">Life at Ecole</h2>
          <ul className="scroller" aria-label="Life at Ecole">
            {life.map((l) => (
              <li className="tile" key={l.title}>
                <div className="media ratio-3-4">
                  <Image src={l.img} alt={l.alt} fill sizes="(min-width: 900px) 260px, 70vw" />
                </div>
                <h3>{l.title}</h3>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="testimonials">
          <h2 id="testimonials">What Parents &amp; Alumnae Say</h2>
          <ul className="scroller quotes" aria-label="Testimonials">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="quote">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <Image src={t.img} alt={t.name} width={64} height={64} className="avatar" />
                    <span><strong>{t.name}</strong><br />{t.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="section alt" aria-labelledby="news">
          <h2 id="news">Updates &amp; Press</h2>
          <div className="grid news">
            {news.map((n) => (
              <article className="card" key={n.title}>
                <div className="media ratio-2-3">
                  <Image src={n.img} alt={n.title} fill sizes="(min-width: 900px) 320px, 92vw" />
                </div>
                <div className="card-body"><h3>{n.title}</h3></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="placements">
          <h2 id="placements">Where Our Alumnae Study</h2>
          <ul className="logos">
            {universities.map((u) => (
              <li key={u.name}>
                <Image src={u.img} alt={u.name} width={200} height={100} sizes="160px" />
              </li>
            ))}
          </ul>
          <p className="center"><a href={url("/academic/placements")}>See all placements →</a></p>
        </section>

        <section className="section alt" aria-labelledby="faq">
          <h2 id="faq">Frequently Asked Questions</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta" aria-labelledby="join">
          <h2 id="join">Join India’s Premier Boarding School for Girls in Dehradun</h2>
          <p>To book a campus tour, please call</p>
          <a className="btn btn-primary btn-lg" href={PHONE_LINK}>{PHONE}</a>
        </section>
      </main>

      <footer className="site-footer">
        <nav aria-label="Footer">
          <ul>
            {nav.slice(0, 8).map((n) => (
              <li key={n.href}><a href={url(n.href)}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <p>Ecole Globale International Girls’ School · Dehradun, Uttarakhand, India · <a href={PHONE_LINK}>{PHONE}</a></p>
      </footer>
    </>
  );
}
