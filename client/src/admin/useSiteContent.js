import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { SITE_CONTENT_DEFAULTS } from '../../../shared/siteContent.js';

// Public website content, used so admin screens show the same logo and banner as the site.
export default function useSiteContent() {
  const [content, setContent] = useState(SITE_CONTENT_DEFAULTS);

  useEffect(() => {
    api('/site-content').then(setContent).catch(() => {});
  }, []);

  return content;
}
