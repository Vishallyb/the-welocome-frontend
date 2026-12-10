import footerLogoImage from '../assets/logo-footer.png';

export default function Footer({ products = [], content = {} }) {
  const year = new Date().getFullYear();
  const footer = content.footer || {};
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
            <a href={footer.linkedinUrl || '#top'} aria-label="LinkedIn"><span className="social-linkedin">in</span></a>
            <a href={footer.instagramUrl || '#top'} aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle className="social-dot" cx="17.2" cy="6.9" r="0.8" />
              </svg>
            </a>
            <a href={footer.facebookUrl || '#top'} aria-label="Facebook"><span className="social-facebook">f</span></a>
            <a href={footer.youtubeUrl || '#top'} aria-label="YouTube">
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
            <li>&#9742; {footer.phone ?? '+91 98765 43210'}</li>
            <li>&#9993; {footer.email ?? 'info@thewelcomeco.in'}</li>
            <li>&#9906; {footer.address ?? 'Noida, Uttar Pradesh, India'}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>&copy; {year} {footer.copyright ?? 'The Welcome Co. All Rights Reserved.'}</span>
          <span className="footer-legal">
            <a href="#top">{footer.privacyLabel ?? 'Privacy Policy'}</a> | <a href="#top">{footer.termsLabel ?? 'Terms &amp; Conditions'}</a> | <a href="#top">{footer.sitemapLabel ?? 'Sitemap'}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
