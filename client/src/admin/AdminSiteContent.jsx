import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ImageUpload from './ImageUpload.jsx';
import { SITE_CONTENT_DEFAULTS, SITE_CONTENT_SECTIONS } from '../../../shared/siteContent.js';
import headerLogo from '../assets/logo-hd.png';
import footerLogo from '../assets/logo-footer.png';
import heroImage from '../assets/hero.png';
import coreImage from '../assets/p4.png';
import soapImage from '../assets/p3.png';
import dentalImage from '../assets/p2.png';
import pouchImage from '../assets/p1.png';
import pouchBannerImage from '../assets/banner.png';
import classicPouchImage from '../assets/p6.png';
import transparentPouchImage from '../assets/p7.png';
import amenitiesImage from '../assets/p10.png';
import towelImage from '../assets/p9.png';
import contactBannerImage from '../assets/contact-bnr.png';

const IMAGE_FALLBACKS = {
  'header.logoUrl': headerLogo,
  'hero.imageUrl': heroImage,
  'branding.bottlesImage': coreImage,
  'branding.soapImage': soapImage,
  'branding.dentalImage': dentalImage,
  'branding.pouchImage': pouchImage,
  'pouch.bannerImage': pouchBannerImage,
  'pouch.classicImage': classicPouchImage,
  'pouch.transparentImage': transparentPouchImage,
  'about.amenitiesImage': amenitiesImage,
  'about.towelImage': towelImage,
  'about.pouchImage': pouchImage,
  'contact.bannerImage': contactBannerImage,
  'contact.productImage': coreImage,
  'footer.logoUrl': footerLogo,
};

function updateSection(content, sectionId, fieldName, value) {
  return {
    ...content,
    [sectionId]: { ...content[sectionId], [fieldName]: value },
  };
}

export default function AdminSiteContent() {
  const [content, setContent] = useState(SITE_CONTENT_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    api('/admin/site-content', { auth: true })
      .then(setContent)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSavedMessage('');
    try {
      const saved = await api('/admin/site-content', { method: 'PUT', body: content, auth: true });
      setContent(saved);
      setSavedMessage('Website content saved.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const update = (sectionId, fieldName, value) => {
    setContent((current) => updateSection(current, sectionId, fieldName, value));
    setSavedMessage('');
  };

  return (
    <form onSubmit={save}>
      <div className="admin-topbar">
        <div>
          <h1>Website Content</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            Edit homepage copy, logos, and section images. Uploaded images are saved on this server.
          </p>
        </div>
        <button className="btn btn-dark btn-sm" type="submit" disabled={saving || loading}>
          {saving ? 'Saving…' : 'Save all changes'}
        </button>
      </div>

      {error && <p className="form-status error">{error}</p>}
      {savedMessage && <p className="form-status success">{savedMessage}</p>}
      {loading ? (
        <div className="card card-body">Loading website content…</div>
      ) : (
        <div className="site-content-groups">
          {SITE_CONTENT_SECTIONS.map((section) => (
            <section className="card site-content-card" key={section.id}>
              <h2>{section.title}</h2>
              <div className="site-content-fields">
                {section.fields.map((field) => {
                  const value = content[section.id]?.[field.name] ?? '';
                  const fieldId = `site-content-${section.id}-${field.name}`;
                  const className = field.type === 'textarea' || field.type === 'image' ? 'full' : '';
                  return (
                    <div className={`site-content-field ${className}`} key={field.name}>
                      {field.type === 'image' ? (
                        <span className="site-content-field-label">{field.label}</span>
                      ) : (
                        <label htmlFor={fieldId}>{field.label}</label>
                      )}
                      {field.type === 'image' ? (
                        <ImageUpload
                          label=""
                          value={value}
                          fallback={IMAGE_FALLBACKS[`${section.id}.${field.name}`]}
                          onChange={(url) => update(section.id, field.name, url)}
                        />
                      ) : field.type === 'textarea' ? (
                        <textarea
                          id={fieldId}
                          rows={3}
                          maxLength={2000}
                          value={value}
                          onChange={(event) => update(section.id, field.name, event.target.value)}
                        />
                      ) : (
                        <input
                          id={fieldId}
                          type="text"
                          maxLength={2000}
                          value={value}
                          onChange={(event) => update(section.id, field.name, event.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </form>
  );
}
