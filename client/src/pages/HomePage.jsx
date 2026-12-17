import { useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { api } from '../api.js';
import { whatsappProps } from '../whatsapp.js';
import useScrollAnimations from '../useScrollAnimations.js';
import { SITE_CONTENT_DEFAULTS } from '../../../shared/siteContent.js';
import heroImage from '../assets/hero.png';
import founderPhoto from '../assets/founder.jpg';
import brandLogo from '../assets/logo-footer.png';
import contactBannerImage from '../assets/contact-bnr.png';
import amenityKitImage from '../assets/1.png';
import refillImage from '../assets/2.png';
import dryAmenityImage from '../assets/3.png';
import bathSoapImage from '../assets/5.png';
import brandedPouchImage from '../assets/p1.png';
import dentalKitImage from '../assets/p2.png';
import brandedSoapImage from '../assets/p3.png';
import brandedBottlesImage from '../assets/p4.png';
import classicPouchImage from '../assets/p6.png';
import transparentPouchImage from '../assets/p7.png';
import pouchBannerImage from '../assets/banner.png';

const POUCH_CATEGORY = 'Amenity Pouch';

const SERVE = [
  {
    label: 'Hotels',
    icon: <svg viewBox="0 0 64 64"><path d="M8 48V29h48v19M8 38h48M13 29V19h17v10M34 29V19h17v10M8 48v5m48-5v5" /></svg>,
  },
  {
    label: 'Resorts',
    icon: <svg viewBox="0 0 64 64"><path d="M32 23v23m0-23c-7-11-15-11-22-9 4 8 11 11 22 11m0-2c2-12 9-17 17-19 0 10-5 17-17 20m1-1c8-8 16-8 23-5-5 7-12 10-23 8M9 49c8-4 15-4 23 0s15 4 23 0m-46 6c8-4 15-4 23 0s15 4 23 0" /></svg>,
  },
  {
    label: 'Villas',
    icon: <svg viewBox="0 0 64 64"><path d="m7 30 25-21 25 21M13 27v28h38V27M25 55V37h14v18M20 31h5m14 0h5M48 18v-6h5v10" /></svg>,
  },
  {
    label: 'Serviced Apartments',
    icon: <svg viewBox="0 0 64 64"><path d="M8 55V25h20v30M28 55V10h28v45M4 55h56M15 32h6m-6 8h6m-6 8h6m18-38h6m7 0h2m-15 9h6m7 0h2m-15 9h6m7 0h2m-15 9h6m7 0h2m-15 9h6m7 0h2" /></svg>,
  },
  {
    label: 'Boutique Stays',
    icon: <svg viewBox="0 0 64 64"><path d="M32 54c-3-15-14-26-26-25 1 13 10 23 26 25Zm0 0c3-15 14-26 26-25-1 13-10 23-26 25Zm0-1c-10-8-12-22 0-40 12 18 10 32 0 40Zm0 1v4" /></svg>,
  },
  {
    label: 'Camps & Glamping',
    icon: <svg viewBox="0 0 64 64"><path d="M9 53 31 25l24 28H9Zm22-28V8m0 0 16 6-16 7m-7 32 8-12 8 12" /></svg>,
  },
];

// Icons for the four highlights in the About section.
const HIGHLIGHT_ICONS = [
  'M5 12l15-7 15 7v17l-15 7-15-7zM5 12l15 7 15-7M20 19v17M12 8.5l15 7v6',
  'M20 17a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 36c1-6 5-8 9-8s8 2 9 8M8 22a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM32 22a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM3 36c0-4 2-6 6-6M37 36c0-4-2-6-6-6M20 4l1.5 3.2 3.5.4-2.6 2.4.7 3.5-3.1-1.8-3.1 1.8.7-3.5L15 7.6l3.5-.4zM9 9v5M6.5 11.5h5M31 9v5M28.5 11.5h5',
  'M18 8a14 14 0 1 0 14 14M18 15a7 7 0 1 0 7 7M18 22 31 9M28 6v6h6l4-5h-5V2z',
  'M6 17v8h6l16 8V9l-16 8zM12 25l3 11h5l-2-9M28 16c4 0 4 10 0 10M33 10l4-3M35 21h4M33 31l4 3',
];

const CLIENT_WORDMARKS = {
  'Radisson Hotels & Resorts': ['Radisson', 'Hotels & Resorts'],
  'Ramada by Wyndham': ['Ramada', 'By Wyndham'],
  'Lemon Tree Hotels': ['Lemon Tree', 'Hotels'],
  'Sarovar Hotels & Resorts': ['Sarovar', 'Hotels & Resorts'],
  'The LaLiT Hotels': ['The LaLiT', 'Hotels'],
  'Fern Hotels & Resorts': ['Fern', 'Hotels & Resorts'],
  'Clarks Inn Hotels': ['Clarks Inn', 'Hotels'],
  'Royal Orchid Hotels': ['Royal Orchid', 'Hotels'],
  'Ginger Hotels': ['Ginger', 'Hotels'],
  'Vivanta by Taj': ['Vivanta', 'By Taj'],
};

function ClientWordmark({ name }) {
  const [brand, descriptor] = CLIENT_WORDMARKS[name] || [name, ''];
  return (
    <span className="client-name">
      <strong>{brand}</strong>
      {descriptor && <small>{descriptor}</small>}
    </span>
  );
}

const IMAGES = {
  'Core Liquid Amenities': brandedBottlesImage,
  'Bath Soap': bathSoapImage,
  'Dry Guest Amenities': dryAmenityImage,
  'Bulk & Refill Solutions': refillImage,
  'Amenity Kits': amenityKitImage,
  'Custom bottles with property branding': brandedBottlesImage,
  'Custom soap with property branding': brandedSoapImage,
  'Custom dental kit box': dentalKitImage,
  'Custom pouch': brandedPouchImage,
};

// Placeholder panel used when a product/client has no image yet.
function Visual({ src, alt, label, tone = 'gold' }) {
  const resolvedSrc = src || IMAGES[alt] || IMAGES[label];
  if (resolvedSrc) return <img className="visual-image" src={resolvedSrc} alt={alt} loading="lazy" />;
  return (
    <div className={`visual visual-${tone}`} role="img" aria-label={alt}>
      <span>{label}</span>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`section-title ${center ? 'center' : ''}`}>
      {eyebrow && (
        <p className="eyebrow">
          {center && <span className="rule" />}
          {eyebrow}
          <span className="rule" />
        </p>
      )}
      <h2>{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}

// One line-icon style for every enquiry field, so they line up the same way.
const FIELD_ICONS = {
  name: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c1-5 4-6 8-6s7 1 8 6',
  email: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2Z',
  business: 'M5 21V4h10v17M15 9h4v12M3 21h18M8 8h1M11 8h1M8 12h1M11 12h1M8 16h1M11 16h1',
  message: 'M4 5h16v11H10l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01',
};

function FieldIcon({ name }) {
  return (
    <svg className="field-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={FIELD_ICONS[name]} />
    </svg>
  );
}

function ContactForm({ content, whatsapp }) {
  const empty = { name: '', email: '', phone: '', business: '', message: '' };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const data = await api('/enquiries', { method: 'POST', body: form });
      setStatus({ type: 'success', text: data.message });
      setForm(empty);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="enquiry-form" onSubmit={onSubmit}>
      <h3>{content.formTitle}</h3>
      <div className="form-grid">
        <label className="field"><FieldIcon name="name" />
          <input name="name" placeholder={content.namePlaceholder} value={form.name} onChange={onChange} required />
        </label>
        <label className="field"><FieldIcon name="email" />
          <input name="email" type="email" placeholder={content.emailPlaceholder} value={form.email} onChange={onChange} required />
        </label>
        <label className="field"><FieldIcon name="phone" />
          <input name="phone" placeholder={content.phonePlaceholder} value={form.phone} onChange={onChange} required />
        </label>
        <label className="field"><FieldIcon name="business" />
          <input name="business" placeholder={content.businessPlaceholder} value={form.business} onChange={onChange} />
        </label>
        <label className="field full"><FieldIcon name="message" />
          <textarea name="message" placeholder={content.messagePlaceholder} rows={4} value={form.message} onChange={onChange} required />
        </label>
      </div>
      {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-dark" disabled={sending}>
          {sending ? 'Sending…' : content.submitButton} <span aria-hidden="true">&rarr;</span>
        </button>
        <a className="btn btn-whatsapp" {...whatsapp}>
          {content.whatsappButton}
        </a>
      </div>
    </form>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  const [siteContent, setSiteContent] = useState(SITE_CONTENT_DEFAULTS);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    Promise.all([api('/products'), api('/clients'), api('/site-content')])
      .then(([p, c, savedContent]) => {
        setProducts(p);
        setClients(c);
        setSiteContent(savedContent);
      })
      .catch((err) => setLoadError(err.message));
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const sections = document.querySelectorAll('.page > section');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    sections.forEach((section) => {
      section.classList.add('motion-ready');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useScrollAnimations([products, clients, siteContent]);

  const whatsapp = whatsappProps(siteContent);
  // Every card comes from a product in Admin > Products, in its sort order.
  const productCards = products.filter((p) => p.category !== POUCH_CATEGORY);
  const mainCards = productCards.slice(0, 2);
  const smallCards = productCards.slice(2);
  const pouchProducts = products.filter((p) => p.category === POUCH_CATEGORY);
  const pouchFallbacks = [
    siteContent.pouch.classicImage || classicPouchImage,
    siteContent.pouch.transparentImage || transparentPouchImage,
  ];
  const serveItems = SERVE.map((item, index) => ({
    ...item,
    label: siteContent.serve[`venue${index + 1}`],
    image: siteContent.serve[`icon${index + 1}`],
  }));
  const about = { ...SITE_CONTENT_DEFAULTS.about, ...siteContent.about };

  return (
    <div id="top" className="page">
      <Header content={siteContent} />

      {/* HERO */}
      <section className="hero">
        <img className="hero-artwork" src={siteContent.hero.imageUrl || heroImage} alt="The Welcome Co. guest amenities" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow left"><span>{siteContent.hero.eyebrow}</span><span className="rule gold" /></p>
            <h1 style={{ whiteSpace: 'pre-line' }}>{siteContent.hero.title}</h1>
            <h3 className="hero-sub">{siteContent.hero.subtitle}</h3>
            <p className="hero-text">{siteContent.hero.description}</p>
            <div className="btn-row">
              <a {...whatsapp} className="btn btn-dark">{siteContent.hero.primaryButton} <span aria-hidden="true">&rarr;</span></a>
              <a {...whatsapp} className="btn btn-outline">{siteContent.hero.secondaryButton}</a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="section products-section">
        <div className="container">
          <SectionTitle
            eyebrow={siteContent.products.eyebrow}
            title={siteContent.products.title}
            subtitle={siteContent.products.subtitle}
          />
          {loadError && <p className="form-status error">Could not load website content: {loadError}</p>}

          <div className="product-grid large">
            {mainCards.map((p) => (
              <article key={p._id} className="product-card large">
                <div className="product-text">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <a {...whatsapp} className="arrow-btn" aria-label={`Enquire about ${p.name}`}>&rarr;</a>
                </div>
                <Visual src={p.imageUrl} alt={p.name} label={p.category} tone={p.category === 'Bath Soap' ? 'cream' : 'gold'} />
              </article>
            ))}
          </div>

          <div className="product-grid three">
            {smallCards.map((p) => (
              <article key={p._id} className="product-card">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <Visual src={p.imageUrl} alt={p.name} label={p.category} tone="cream" />
                <a {...whatsapp} className="arrow-btn" aria-label={`Enquire about ${p.name}`}>&rarr;</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM BRANDING */}
      <section id="branding" className="section band branding-section">
        <div className="container split branding-split">
          <div className="branding-copy">
            <p className="eyebrow left"><span>{siteContent.branding.eyebrow}</span><span className="rule gold" /></p>
            <h2 className="big" style={{ whiteSpace: 'pre-line' }}>{siteContent.branding.title}</h2>
            <p className="lead">{siteContent.branding.description}</p>
            <ul className="checks">
              <li>{siteContent.branding.point1}</li>
              <li>{siteContent.branding.point2}</li>
              <li>{siteContent.branding.point3}</li>
            </ul>
            <a {...whatsapp} className="btn btn-dark">{siteContent.branding.button} <span aria-hidden="true">&rarr;</span></a>
          </div>
          <div className="brand-grid">
            <Visual src={siteContent.branding.bottlesImage || brandedBottlesImage} alt="Custom bottles with property branding" label="Rivera Resorts · Bottles" tone="gold" />
            <Visual src={siteContent.branding.soapImage || brandedSoapImage} alt="Custom soap with property branding" label="The Oakwood Resorts · Soap" tone="cream" />
            <Visual src={siteContent.branding.dentalImage || dentalKitImage} alt="Custom dental kit box" label="Aura Boutique Stays · Dental Kit" tone="cream" />
            <Visual src={siteContent.branding.pouchImage || brandedPouchImage} alt="Custom pouch" label="Misty Hills Villas · Pouch" tone="dark" />
          </div>
        </div>
      </section>

      {/* AMENITY POUCH */}
      <section id="pouch" className="pouch-section">
        <div className="pouch-hero">
          <img className="pouch-hero-art" src={siteContent.pouch.bannerImage || pouchBannerImage} alt="The Welcome Co. branded amenity pouch filled with guest essentials" />
          <div className="container pouch-hero-inner">
            <div className="pouch-copy">
            <p className="eyebrow left"><span>{siteContent.pouch.eyebrow}</span><span className="rule gold" /></p>
            <h2 className="big" style={{ whiteSpace: 'pre-line' }}>{siteContent.pouch.title}</h2>
            <p className="lead">{siteContent.pouch.description}</p>
            <div className="feature-strip">
              <div>
                <svg className="pouch-feature-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="m16 3 12 7-12 7L4 10l12-7Z M4 16l12 7 12-7 M4 22l12 7 12-7" />
                </svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.pouch.feature1}</span>
              </div>
              <div>
                <svg className="pouch-feature-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="m19 5 8 8M5 27l8-2 14-14-6-6L7 20l-2 7ZM4 5l8 8m-4-4 4-4M19 19l8 8m-4-4 4-4" />
                </svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.pouch.feature2}</span>
              </div>
              <div>
                <svg className="pouch-feature-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M27 5C14 5 6 9 6 19c0 5 4 8 8 8 9 0 13-9 13-22ZM5 8c0 9 4 13 11 16m-3 3 7-10" />
                </svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.pouch.feature3}</span>
              </div>
            </div>
            <a {...whatsapp} className="btn btn-dark">{siteContent.pouch.button} <span aria-hidden="true">&rarr;</span></a>
            </div>
          </div>
        </div>
        <div className="container pouch-cards">
          {pouchProducts.map((p, index) => (
            <article key={p._id} className="pouch-card">
              <Visual src={p.imageUrl || pouchFallbacks[index % pouchFallbacks.length]} alt={p.name} label={p.name} tone="cream" />
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section id="serve" className="section serve-section">
        <div className="container">
          <SectionTitle
            eyebrow={siteContent.serve.eyebrow}
            title={siteContent.serve.title}
            subtitle={siteContent.serve.subtitle}
          />
          <div className="serve-row">
            {serveItems.map((s) => (
              <div key={s.label} className="serve-item">
                <span className="serve-icon" aria-hidden="true">{s.image ? <img src={s.image} alt="" /> : s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="center mt">
            <a {...whatsapp} className="btn btn-outline">{siteContent.serve.button} <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </section>

      {/* ABOUT: full-width founder banner; each .reveal animates in, in order of --d */}
      <section id="about" className="about-section">
        <div className="founder-photo">
          <img src={about.founderImage || founderPhoto} alt={`${about.founderName}, ${about.founderRole}`} loading="lazy" />
        </div>
        <div className="container founder-inner">
          <div className="founder-copy">
            <img className="founder-logo reveal" style={{ '--d': '.1s' }} src={siteContent.footer.logoUrl || brandLogo} alt="The Welcome Co." />
            <span className="founder-rule" />
            <h2>
              <span className="reveal" style={{ '--d': '.35s' }}>{about.heading}</span>
              <em className="reveal" style={{ '--d': '.55s' }}>{about.headingAccent}</em>
            </h2>
            <p className="founder-intro reveal" style={{ '--d': '.75s' }}>{about.intro}</p>
            <ul className="founder-points">
              {HIGHLIGHT_ICONS.map((path, index) => (
                <li key={path} className="reveal" style={{ '--d': `${0.95 + index * 0.15}s` }}>
                  <svg viewBox="0 0 40 40" aria-hidden="true"><path d={path} pathLength="1" /></svg>
                  <span>{about[`highlight${index + 1}`]}</span>
                </li>
              ))}
            </ul>
            <div className="founder-sign reveal" style={{ '--d': '1.6s' }}>
              <strong>{about.founderName}</strong>
              <span>{about.founderRole}</span>
            </div>
            <div className="reveal" style={{ '--d': '1.9s' }}>
              <a {...whatsapp} className="btn btn-dark">{about.button} <span aria-hidden="true">&rarr;</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="section client-section">
        <div className="container">
          <SectionTitle
            eyebrow={siteContent.clients.eyebrow}
            title={siteContent.clients.title}
            subtitle={siteContent.clients.subtitle}
          />
          <div className="client-grid">
            {clients.map((c) => (
              <div key={c._id} className="client-card" title={c.name}>
                {c.logoUrl ? <img src={c.logoUrl} alt={c.name} loading="lazy" /> : <ClientWordmark name={c.name} />}
              </div>
            ))}
          </div>
          <div className="center mt">
            <a {...whatsapp} className="btn btn-outline">{siteContent.clients.button} <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <img className="contact-banner-art" src={siteContent.contact.bannerImage || contactBannerImage} alt="" />
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow left"><span>{siteContent.contact.eyebrow}</span><span className="rule dark" /></p>
            <h2 className="big">{siteContent.contact.title}</h2>
            <h3 className="gold-sub" style={{ whiteSpace: 'pre-line' }}>{siteContent.contact.subtitle}</h3>
            <p className="lead" style={{ whiteSpace: 'pre-line' }}>{siteContent.contact.description}</p>
            <div className="features">
              <div>
                <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 22v-3a13 13 0 0 1 26 0v3M7 21h5v10H9a2 2 0 0 1-2-2v-8Zm26 0h-5v10h3a2 2 0 0 0 2-2v-8ZM28 32a8 8 0 0 1-8 4h-3" /></svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.contact.feature1}</span>
              </div>
              <div>
                <svg viewBox="0 0 40 40" aria-hidden="true"><path d="m20 5 16 9-16 9-16-9 16-9ZM4 20l16 9 16-9M4 26l16 9 16-9" /></svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.contact.feature2}</span>
              </div>
              <div>
                <svg viewBox="0 0 40 40" aria-hidden="true"><path d="m4 16 8-8 7 3 4-2 13 7-5 7-7-3-5 5-4-2-4 2-7-9Zm8-8 7 7 5-4m-13 9 5 4m3-6 5 4m2-7 5 4" /></svg>
                <span style={{ whiteSpace: 'pre-line' }}>{siteContent.contact.feature3}</span>
              </div>
            </div>
            <img className="contact-product-art" src={siteContent.contact.productImage || brandedBottlesImage} alt="The Welcome Co. guest amenity products" />
          </div>
          <ContactForm content={siteContent.contact} whatsapp={whatsapp} />
        </div>
      </section>

      <Footer products={products} content={siteContent} />
    </div>
  );
}
