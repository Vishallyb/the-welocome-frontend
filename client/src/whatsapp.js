import { SITE_CONTENT_DEFAULTS } from '../../shared/siteContent.js';

// Link props for every call-to-action button. The number is set in Admin > Website Content > Contact.
export const whatsappProps = (content) => ({
  href: content?.contact?.whatsappUrl?.startsWith('http')
    ? content.contact.whatsappUrl
    : SITE_CONTENT_DEFAULTS.contact.whatsappUrl,
  target: '_blank',
  rel: 'noreferrer',
});
