import { SITE_CONTENT_DEFAULTS } from '../../shared/siteContent.js';

// Buttons use Contact > WhatsApp number; if that is empty, the footer mobile number.
export function phoneDigits(phone) {
  const digits = String(phone || '').replace(/\D/g, '').replace(/^0+/, '');
  // a bare 10-digit number is an Indian mobile
  return digits.length === 10 ? `91${digits}` : digits;
}

export function whatsappProps(content) {
  const number = phoneDigits(content?.contact?.whatsappNumber)
    || phoneDigits(content?.footer?.phone)
    || phoneDigits(SITE_CONTENT_DEFAULTS.footer.phone);
  const message = content?.contact?.whatsappMessage ?? SITE_CONTENT_DEFAULTS.contact.whatsappMessage;
  return {
    href: `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`,
    target: '_blank',
    rel: 'noreferrer',
  };
}
