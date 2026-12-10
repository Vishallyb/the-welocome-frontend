import { useEffect, useState } from 'react';
import logoImage from '../assets/logo-hd.png';
import { whatsappProps } from '../whatsapp.js';

const NAV = [
  { href: '#top', key: 'navHome', label: 'Home' },
  { href: '#products', key: 'navProducts', label: 'Products' },
  { href: '#branding', key: 'navBranding', label: 'Custom Branding' },
  { href: '#pouch', key: 'navPouch', label: 'Amenity Pouch' },
  { href: '#serve', key: 'navServe', label: 'Who We Serve' },
  { href: '#about', key: 'navAbout', label: 'About' },
  { href: '#clients', key: 'navClients', label: 'Clients' },
  { href: '#contact', key: 'navContact', label: 'Contact' },
];

export default function Header({ content = {} }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const header = content.header || {};

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="header-brand" aria-label="The Welcome Co. home">
          <img src={header.logoUrl || logoImage} alt="The Welcome Co." />
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          &#9776;
        </button>
        <nav id="primary-navigation" className={`main-nav ${open ? 'open' : ''}`}>
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={active === n.href.slice(1) ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {header[n.key] ?? n.label}
            </a>
          ))}
        </nav>
        <a {...whatsappProps(content)} className="btn btn-dark btn-sm header-cta">
          {header.cta ?? 'Business Enquiry'} <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </header>
  );
}
