import { useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { api } from '../api.js';
import { whatsappProps } from '../whatsapp.js';
import { SITE_CONTENT_DEFAULTS } from '../../../shared/siteContent.js';
import heroImage from '../assets/hero.png';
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
import aboutAmenitiesImage from '../assets/p10.png';
import aboutTowelImage from '../assets/p9.png';
import aboutPouchImage from '../assets/p11.png';

const CATEGORY_ORDER = ['Core Liquid Amenities', 'Bath Soap', 'Dry Guest Amenities', 'Bulk & Refill Solutions', 'Amenity Kits'];
const PRODUCT_CATEGORY_FIELDS = [
  { category: CATEGORY_ORDER[0], title: 'coreTitle', description: 'coreDescription' },
  { category: CATEGORY_ORDER[1], title: 'bathTitle', description: 'bathDescription' },
  { category: CATEGORY_ORDER[2], title: 'dryTitle', description: 'dryDescription' },
  { category: CATEGORY_ORDER[3], title: 'bulkTitle', description: 'bulkDescription' },
  { category: CATEGORY_ORDER[4], title: 'kitsTitle', description: 'kitsDescription' },
];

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

const FEATURES = [
  {
    label: 'Quality Assured',
    icon: <svg viewBox="0 0 40 40"><path d="M20 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm-4 21-3 10 7-4 7 4-3-10M20 11l2 5 5 .4-4 3.2 1.3 5-4.3-2.8-4.3 2.8 1.3-5-4-3.2 5-.4 2-5Z" /></svg>,
  },
  {
    label: 'Custom Branding',
    icon: <svg viewBox="0 0 40 40"><path d="m20 5 16 9-16 9-16-9 16-9ZM4 20l16 9 16-9M4 26l16 9 16-9" /></svg>,
  },
  {
    label: 'Thoughtful Essentials',
    icon: <svg viewBox="0 0 40 40"><path d="M34 7C18 7 8 12 8 25c0 6 5 10 10 10 11 0 16-12 16-28ZM7 11c0 12 5 18 15 21m-5 3 9-13" /></svg>,
  },
  {
    label: 'Reliable Partner',
    icon: <svg viewBox="0 0 40 40"><path d="m4 17 7-7 7 3 4-2 14 7-5 6-7-3-5 5-4-2-4 2-7-9Zm7-7 7 7 5-4m-13 9 5 4m3-6 5 4m2-7 5 4" /></svg>,
  },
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
  'Branded amenity pouch': 'https://images.unsplash.com/photo-1583845112203-454c2254d6a8?auto=format&fit=crop&w=900&q=85',
  'Guest room amenities': 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85',
  'Embroidered towel': 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=85',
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

function ContactForm({ content }) {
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
        <label className="field"><span aria-hidden="true">👤</span>
          <input name="name" placeholder={content.namePlaceholder} value={form.name} onChange={onChange} required />
        </label>
        <label className="field"><span aria-hidden="true">✉</span>
          <input name="email" type="email" placeholder={content.emailPlaceholder} value={form.email} onChange={onChange} required />
        </label>
        <label className="field"><span aria-hidden="true">☎</span>
          <input name="phone" placeholder={content.phonePlaceholder} value={form.phone} onChange={onChange} required />
        </label>
        <label className="field"><span aria-hidden="true">🏢</span>
          <input name="business" placeholder={content.businessPlaceholder} value={form.business} onChange={onChange} />
        </label>
        <label className="field full"><span aria-hidden="true">💬</span>
          <textarea name="message" placeholder={content.messagePlaceholder} rows={4} value={form.message} onChange={onChange} required />
        </label>
      </div>
      {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-dark" disabled={sending}>
          {sending ? 'Sending…' : content.submitButton} <span aria-hidden="true">&rarr;</span>
        </button>
        <a className="btn btn-whatsapp" {...whatsappProps({ contact: content })}>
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

  const whatsapp = whatsappProps(siteContent);
  const productsByCategory = (cat) => products.filter((p) => p.category === cat);
  const productCards = PRODUCT_CATEGORY_FIELDS.map((field) => ({
    ...field,
    title: siteContent.products[field.title],
    description: siteContent.products[field.description],
  }));
  const mainCards = productCards.slice(0, 2);
  const smallCards = productCards.slice(2);
  const serveItems = SERVE.map((item, index) => ({
    ...item,
    label: siteContent.serve[`venue${index + 1}`],
    image: siteContent.serve[`icon${index + 1}`],
  }));
  const features = FEATURES.map((feature, index) => ({
    ...feature,
    label: siteContent.about[`feature${index + 1}`],
  }));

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
            {mainCards.map(({ category, title, description }) => {
              const items = productsByCategory(category);
              const first = items[0];
              return (
                <article key={category} className="product-card large">
                  <div className="product-text">
                    <h3 style={{ whiteSpace: 'pre-line' }}>{title}</h3>
                    <p>{description || first?.description}</p>
                    <a {...whatsapp} className="arrow-btn" aria-label={`Enquire about ${category}`}>&rarr;</a>
                  </div>
                  <Visual src={first?.imageUrl} alt={category} label={category} tone={category === 'Bath Soap' ? 'cream' : 'gold'} />
                </article>
              );
            })}
          </div>

          <div className="product-grid three">
            {smallCards.map(({ category, title, description }) => {
              const items = productsByCategory(category);
              const first = items[0];
              return (
                <article key={category} className="product-card">
                  <h3 style={{ whiteSpace: 'pre-line' }}>{title}</h3>
                  <p>{description || first?.description || 'Curated essentials for your guests.'}</p>
                  <Visual src={first?.imageUrl} alt={category} label={category} tone="cream" />
                  <a {...whatsapp} className="arrow-btn" aria-label={`Enquire about ${category}`}>&rarr;</a>
                </article>
              );
            })}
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
          <article className="pouch-card">
            <Visual src={siteContent.pouch.classicImage || classicPouchImage} alt="Classic branded amenity pouch" label="Classic Pouch" tone="cream" />
            <div>
              <h3>{siteContent.pouch.classicTitle}</h3>
              <p>{siteContent.pouch.classicDescription}</p>
            </div>
          </article>
          <article className="pouch-card">
            <Visual src={siteContent.pouch.transparentImage || transparentPouchImage} alt="Transparent branded amenity pouch" label="Transparent Pouch" tone="cream" />
            <div>
              <h3>{siteContent.pouch.transparentTitle}</h3>
              <p>{siteContent.pouch.transparentDescription}</p>
            </div>
          </article>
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

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="container split about">
          <div className="about-visuals">
            <Visual src={siteContent.about.amenitiesImage || aboutAmenitiesImage} alt="Welcome Co. hotel amenities displayed beside a guest bed" label="Guest room amenities" />
            <Visual src={siteContent.about.towelImage || aboutTowelImage} alt="Welcome Co. logo embroidered on a white towel" label="Embroidered towel" />
            <Visual src={siteContent.about.pouchImage || aboutPouchImage} alt="Welcome Co. branded amenity pouch" label="Branded amenity pouch" />
          </div>
          <div className="about-copy">
            <p className="eyebrow left"><span>{siteContent.about.eyebrow}</span><span className="rule dark" /></p>
            <h2 className="big">{siteContent.about.title}</h2>
            <h3 className="gold-sub">{siteContent.about.subtitle}</h3>
            <p className="lead">{siteContent.about.description}</p>
            <div className="features">
              {features.map((f) => (
                <div key={f.label}><span className="ficon round">{f.icon}</span>{f.label}</div>
              ))}
            </div>
            <a {...whatsapp} className="btn btn-dark">{siteContent.about.button} <span aria-hidden="true">&rarr;</span></a>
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
          <ContactForm content={siteContent.contact} />
        </div>
      </section>

      <Footer products={products} content={siteContent} />
    </div>
  );
}
