import footerLogoImage from '../assets/logo-footer.png';
import { phoneDigits } from '../whatsapp.js';

export default function Footer({ products = [], content = {} }) {
  const year = new Date().getFullYear();
  const footer = content.footer || {};
  const phone = footer.phone ?? '+91 96433 00034';
  const email = footer.email ?? 'info@thewelcomeco.com';
  // every icon is shown; it becomes clickable once its link is added in admin
  const link = (url) => (/^https?:\/\//i.test(url || '') ? { href: url, target: '_blank', rel: 'noreferrer' } : {});
  const social = {
    linkedin: link(footer.linkedinUrl),
    instagram: link(footer.instagramUrl),
    facebook: link(footer.facebookUrl),
    youtube: link(footer.youtubeUrl),
  };
  return (
    <footer className="site-footer">
      <div className="footer-waves" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="footer-logo-link" aria-label="The Welcome Co. home">
            <img src={footer.logoUrl || footerLogoImage} alt="The Welcome Co. — Hospitality Guest Amenities" />
          </a>
          <p>{footer.description ?? 'Premium guest amenities and hospitality essentials for hotels, resorts, villas and premium stays.'}</p>
          <div className="social">
            <a {...social.linkedin} aria-label="LinkedIn"><span className="social-linkedin">in</span></a>
            <a {...social.instagram} aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle className="social-dot" cx="17.2" cy="6.9" r="0.8" />
              </svg>
            </a>
            <a {...social.facebook} aria-label="Facebook"><span className="social-facebook">f</span></a>
            <a {...social.youtube} aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5.5" width="17" height="13" rx="4" />
                <path className="social-play" d="M10 9v6l5-3-5-3Z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4>{footer.quickLinksTitle ?? 'Quick Links'}</h4>
          <ul>
            <li><a href="#top">{footer.linkHome ?? 'Home'}</a></li>
            <li><a href="#about">{footer.linkAbout ?? 'About Us'}</a></li>
            <li><a href="#products">{footer.linkProducts ?? 'Our Products'}</a></li>
            <li><a href="#pouch">{footer.linkPouch ?? 'Amenity Pouch'}</a></li>
            <li><a href="#serve">{footer.linkServe ?? 'Who We Serve'}</a></li>
            <li><a href="#clients">{footer.linkClients ?? 'Our Clients'}</a></li>
            <li><a href="#contact">{footer.linkContact ?? 'Contact Us'}</a></li>
          </ul>
        </div>
        <div>
          <h4>{footer.productsTitle ?? 'Our Products'}</h4>
          <ul>
            {[...new Set(products.map((p) => p.category))].map((category) => (
              <li key={category}><a href="#products">{category}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{footer.contactTitle ?? 'Get in Touch'}</h4>
          <ul className="contact-list">
            <li>&#9742; <a href={`tel:+${phoneDigits(phone)}`}>{phone}</a></li>
            <li>&#9993; <a href={`mailto:${email}`}>{email}</a></li>
            <li>&#9906; {footer.address ?? 'Noida, Uttar Pradesh, India'}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="footer-credit">
            &copy; {year} {footer.copyright ?? 'The Welcome Co. All Rights Reserved.'} | Developed by{' '}
            <a href="https://lybtechnology.com" target="_blank" rel="noreferrer">LYB Technology</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
