import { useState } from 'react';
import { tokenStore } from '../api.js';
import compressImage from './compressImage.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ImageUpload({ value, fallback = '', label, size, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError('');
    if (file.size > MAX_FILE_SIZE) {
      setError('Image must be 5 MB or smaller');
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      // If the browser cannot compress it, send the original.
      body.append('image', await compressImage(file).catch(() => file));
      const response = await fetch('/api/admin/media', {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenStore.get() || ''}` },
        body,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401) {
          tokenStore.clear();
          window.location.href = '/admin/login';
        }
        if (response.status === 413) throw new Error('The server rejected this image as too large. Try a smaller file.');
        throw new Error(data.message || `Upload failed (${response.status})`);
      }
      onChange(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="image-upload">
      {label && <span className="image-upload-label">{label}</span>}
      {(value || fallback) && (
        <img className="image-upload-preview" src={value || fallback} alt="" />
      )}
      {!value && fallback && <span className="note">Using the included image until a replacement is uploaded.</span>}
      <div className="image-upload-actions">
        <label className="image-upload-control">
          <span className="btn-small">{uploading ? 'Uploading…' : value || fallback ? 'Change image' : 'Choose image'}</span>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={uploading} />
        </label>
        {value && (
          <button type="button" className="btn-small danger" onClick={() => onChange('')} disabled={uploading}>
            {fallback ? 'Restore default' : 'Remove'}
          </button>
        )}
      </div>
      {size && <span className="image-size">Recommended size: {size}</span>}
      <span className="note">JPG, PNG, or WebP; up to 5 MB.</span>
      {error && <span className="form-status error image-upload-error">{error}</span>}
    </div>
  );
}
