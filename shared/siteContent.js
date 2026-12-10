const text = (name, label, value = '', type = 'text') => ({ name, label, value, type });
const image = (name, label) => text(name, label, '', 'image');
const area = (name, label, value = '') => text(name, label, value, 'textarea');
const link = (name, label, value = '#top') => text(name, label, value, 'url');

export const SITE_CONTENT_SECTIONS = [
  {
    id: 'header',
    title: 'Header',
    fields: [
      image('logoUrl', 'Header logo'),
      text('navHome', 'Home navigation label', 'Home'),
      text('navProducts', 'Products navigation label', 'Products'),
      text('navBranding', 'Custom branding navigation label', 'Custom Branding'),
      text('navPouch', 'Amenity pouch navigation label', 'Amenity Pouch'),
      text('navServe', 'Who we serve navigation label', 'Who We Serve'),
      text('navAbout', 'About navigation label', 'About'),
      text('navClients', 'Clients navigation label', 'Clients'),
      text('navContact', 'Contact navigation label', 'Contact'),
      text('cta', 'Enquiry button label', 'Business Enquiry'),
    ],
  },
  {
    id: 'hero',
    title: 'Hero banner',
    fields: [
      text('eyebrow', 'Eyebrow', 'PREMIUM GUEST AMENITIES'),
      area('title', 'Main heading', 'Premium Guest\nAmenities'),
      text('subtitle', 'Subheading', 'For Hotels, Resorts, Villas & Premium Stays'),
      area('description', 'Description', 'Customized toiletries, guest amenities and hospitality essentials designed for a refined guest experience.'),
      text('primaryButton', 'Primary button label', 'Request Quote'),
      text('secondaryButton', 'Secondary button label', 'View Products'),
      image('imageUrl', 'Hero banner image'),
    ],
  },
  {
    id: 'products',
    title: 'Products section',
    fields: [
      text('eyebrow', 'Eyebrow', 'OUR PRODUCTS'),
      text('title', 'Section heading', 'A Complete Range of Guest Amenities'),
      area('subtitle', 'Section description', 'Thoughtfully curated toiletries and hospitality essentials for modern properties.'),
      text('coreTitle', 'Core liquid amenities title', 'Core Liquid\nAmenities'),
      area('coreDescription', 'Core liquid amenities description', 'Shampoo, Conditioner, Body Wash & Body Lotion'),
      text('bathTitle', 'Bath soap title', 'Bath Soap'),
      area('bathDescription', 'Bath soap description', 'Gentle and refreshing bath soaps.'),
      text('dryTitle', 'Dry guest amenities title', 'Dry Guest\nAmenities'),
      area('dryDescription', 'Dry guest amenities description', 'Essential guest conveniences for a comfortable stay.'),
      text('bulkTitle', 'Bulk and refill title', 'Bulk & Refill\nSolutions'),
      area('bulkDescription', 'Bulk and refill description', 'High-volume amenities for seamless operations.'),
      text('kitsTitle', 'Amenity kits title', 'Amenity Kits'),
      area('kitsDescription', 'Amenity kits description', 'Curated, branded kits for a complete guest experience.'),
    ],
  },
  {
    id: 'branding',
    title: 'Custom branding section',
    fields: [
      text('eyebrow', 'Eyebrow', 'CUSTOM BRANDING'),
      area('title', 'Section heading', 'Your Property.\nOur Amenities.'),
      area('description', 'Description', "Personalize every amenity with your hotel's logo, design and identity."),
      text('point1', 'First benefit', 'Logo on Bottles & Labels'),
      text('point2', 'Second benefit', 'Customized Packaging'),
      text('point3', 'Third benefit', 'Property-Specific Design'),
      text('button', 'Button label', 'Explore Custom Branding'),
      image('bottlesImage', 'Custom bottles image'),
      image('soapImage', 'Custom soap image'),
      image('dentalImage', 'Custom dental kit image'),
      image('pouchImage', 'Custom pouch image'),
    ],
  },
  {
    id: 'pouch',
    title: 'Amenity pouch section',
    fields: [
      text('eyebrow', 'Eyebrow', 'AMENITY POUCH'),
      area('title', 'Section heading', 'Branded Amenity\nPouches'),
      area('description', 'Description', "Thoughtfully curated amenity pouches that combine essential guest comforts with your property's brand identity."),
      area('feature1', 'First benefit', 'Curated\nCombinations'),
      area('feature2', 'Second benefit', 'Custom\nBranding'),
      area('feature3', 'Third benefit', 'Premium\nPackaging'),
      text('button', 'Button label', 'Explore Amenity Pouch'),
      image('bannerImage', 'Pouch banner image'),
      text('classicTitle', 'Classic pouch title', 'Classic Pouch'),
      area('classicDescription', 'Classic pouch description', 'A premium, durable pouch with a timeless look.'),
      image('classicImage', 'Classic pouch image'),
      text('transparentTitle', 'Transparent pouch title', 'Transparent Pouch'),
      area('transparentDescription', 'Transparent pouch description', 'A sleek, modern pouch with clear visibility.'),
      image('transparentImage', 'Transparent pouch image'),
    ],
  },
  {
    id: 'serve',
    title: 'Who we serve section',
    fields: [
      text('eyebrow', 'Eyebrow', 'WHO WE SERVE'),
      text('title', 'Section heading', 'Serving the Entire Hospitality Spectrum'),
      area('subtitle', 'Section description', 'Tailored amenity solutions for a wide range of hospitality businesses.'),
      text('venue1', 'First hospitality type', 'Hotels'),
      text('venue2', 'Second hospitality type', 'Resorts'),
      text('venue3', 'Third hospitality type', 'Villas'),
      text('venue4', 'Fourth hospitality type', 'Serviced Apartments'),
      text('venue5', 'Fifth hospitality type', 'Boutique Stays'),
      text('venue6', 'Sixth hospitality type', 'Camps & Glamping'),
      text('button', 'Button label', 'Partner With Us'),
      image('icon1', 'First hospitality icon'),
      image('icon2', 'Second hospitality icon'),
      image('icon3', 'Third hospitality icon'),
      image('icon4', 'Fourth hospitality icon'),
      image('icon5', 'Fifth hospitality icon'),
      image('icon6', 'Sixth hospitality icon'),
    ],
  },
  {
    id: 'about',
    title: 'About section',
    fields: [
      text('eyebrow', 'Eyebrow', 'ABOUT US'),
      text('title', 'Section heading', 'The Welcome Co.'),
      text('subtitle', 'Subheading', 'Your Hospitality Amenities Partner'),
      area('description', 'Description', 'We specialize in high-quality, customizable guest amenities for hotels, resorts, villas and premium stays, helping you create a more comfortable, memorable guest experience.'),
      text('feature1', 'First benefit', 'Quality Assured'),
      text('feature2', 'Second benefit', 'Custom Branding'),
      text('feature3', 'Third benefit', 'Thoughtful Essentials'),
      text('feature4', 'Fourth benefit', 'Reliable Partner'),
      text('button', 'Button label', 'Know More About Us'),
      image('amenitiesImage', 'Guest room amenities image'),
      image('towelImage', 'Embroidered towel image'),
      image('pouchImage', 'Branded pouch image'),
    ],
  },
  {
    id: 'clients',
    title: 'Clients section',
    fields: [
      text('eyebrow', 'Eyebrow', 'OUR CLIENTS'),
      text('title', 'Section heading', 'Trusted by Leading Hospitality Brands'),
      area('subtitle', 'Section description', 'Proud to partner with hotels, resorts and premium properties across India.'),
      text('button', 'Button label', 'View All Clients'),
    ],
  },
  {
    id: 'contact',
    title: 'Contact section',
    fields: [
      text('eyebrow', 'Eyebrow', 'CONTACT US'),
      text('title', 'Section heading', "Let's Connect"),
      area('subtitle', 'Subheading', 'For Queries, Collaboration\nor Bulk Enquiries'),
      area('description', 'Description', "We're here to help you with product information, custom branding, or hospitality requirements.\nGet in touch and our team will connect with you shortly."),
      area('feature1', 'First benefit', 'Quick\nResponse'),
      area('feature2', 'Second benefit', 'Tailored\nSolutions'),
      area('feature3', 'Third benefit', 'Bulk &\nCustom Orders'),
      image('bannerImage', 'Contact banner background'),
      image('productImage', 'Contact product image'),
      text('formTitle', 'Enquiry form heading', 'Send Us an Enquiry'),
      text('namePlaceholder', 'Name field placeholder', 'Your Name *'),
      text('emailPlaceholder', 'Email field placeholder', 'Email Address *'),
      text('phonePlaceholder', 'Phone field placeholder', 'Phone Number *'),
      text('businessPlaceholder', 'Business field placeholder', 'Property / Business Name'),
      text('messagePlaceholder', 'Message field placeholder', 'Your Message / Requirement *'),
      text('submitButton', 'Submit button label', 'Send Enquiry'),
      text('whatsappButton', 'WhatsApp button label', 'Chat on WhatsApp'),
      link('whatsappUrl', 'WhatsApp link', 'https://wa.me/919876543210?text=Hello%20The%20Welcome%20Co.%2C%20I%20would%20like%20to%20know%20more.'),
    ],
  },
  {
    id: 'footer',
    title: 'Footer',
    fields: [
      image('logoUrl', 'Footer logo'),
      area('description', 'Brand description', 'Premium guest amenities and hospitality essentials for hotels, resorts, villas and premium stays.'),
      text('quickLinksTitle', 'Quick links heading', 'Quick Links'),
      text('productsTitle', 'Products heading', 'Our Products'),
      text('contactTitle', 'Contact heading', 'Get in Touch'),
      text('linkHome', 'Home link label', 'Home'),
      text('linkAbout', 'About link label', 'About Us'),
      text('linkProducts', 'Products link label', 'Our Products'),
      text('linkPouch', 'Amenity pouch link label', 'Amenity Pouch'),
      text('linkServe', 'Who we serve link label', 'Who We Serve'),
      text('linkClients', 'Clients link label', 'Our Clients'),
      text('linkContact', 'Contact link label', 'Contact Us'),
      text('phone', 'Phone number', '+91 98765 43210'),
      text('email', 'Email address', 'info@thewelcomeco.com'),
      text('address', 'Address', 'Noida, Uttar Pradesh, India'),
      link('linkedinUrl', 'LinkedIn profile'),
      link('instagramUrl', 'Instagram profile'),
      link('facebookUrl', 'Facebook profile'),
      link('youtubeUrl', 'YouTube channel'),
      text('copyright', 'Copyright text', 'The Welcome Co. All Rights Reserved.'),
    ],
  },
];

export const SITE_CONTENT_DEFAULTS = Object.fromEntries(
  SITE_CONTENT_SECTIONS.map(({ id, fields }) => [
    id,
    Object.fromEntries(fields.map(({ name, value }) => [name, value])),
  ])
);

// Removed fields that may still exist in saved content; they are dropped instead of rejected.
const RETIRED_FIELDS = new Set(['footer.privacyLabel', 'footer.termsLabel', 'footer.sitemapLabel']);

function isAllowedUrl(value, type) {
  if (!value) return true;
  if (type === 'url' && value.startsWith('#')) return true;
  if (/^https?:\/\/[^\s]+$/i.test(value)) return true;
  return type === 'image' && /^\/api\/uploads\/[a-z0-9-]+\.(?:png|jpe?g|webp)$/i.test(value);
}

export function sanitizeSiteContent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Site content must be an object');
  }

  const result = {};
  const allowedSections = new Set(SITE_CONTENT_SECTIONS.map(({ id }) => id));
  for (const key of Object.keys(input)) {
    if (!allowedSections.has(key)) throw new Error(`Unknown content section: ${key}`);
  }

  for (const { id, fields } of SITE_CONTENT_SECTIONS) {
    const section = input[id] ?? {};
    if (!section || typeof section !== 'object' || Array.isArray(section)) {
      throw new Error(`Invalid content for ${id}`);
    }

    const allowedFields = new Set(fields.map(({ name }) => name));
    for (const key of Object.keys(section)) {
      if (!allowedFields.has(key) && !RETIRED_FIELDS.has(`${id}.${key}`)) throw new Error(`Unknown ${id} field: ${key}`);
    }

    result[id] = {};
    for (const { name, value: fallback, type } of fields) {
      const fieldValue = section[name] ?? fallback;
      if (typeof fieldValue !== 'string' || fieldValue.length > 2000) {
        throw new Error(`Invalid value for ${id}.${name}`);
      }
      if ((type === 'image' || type === 'url') && !isAllowedUrl(fieldValue.trim(), type)) {
        throw new Error(`Use a valid HTTPS URL or uploaded image for ${id}.${name}`);
      }
      result[id][name] = fieldValue.trim();
    }
  }

  return result;
}
