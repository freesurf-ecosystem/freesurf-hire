import React, { useRef, useState } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const BUCKET = 'hire-avatars';
const MAX_SIDE = 512;

// Square-crops (centre) and shrinks the image to 512px JPEG in the browser, so
// uploads are small and every card gets a consistent round photo.
async function resizeToJpeg(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const out = Math.min(MAX_SIDE, side);
  const canvas = document.createElement('canvas');
  canvas.width = out;
  canvas.height = out;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not process the image');
  ctx.fillStyle = '#ffffff'; // transparent logos get a white background
  ctx.fillRect(0, 0, out, out);
  ctx.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    out,
    out
  );
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not process the image'))), 'image/jpeg', 0.88)
  );
}

interface AvatarUploadProps {
  profileId: string;
  value: string;
  label: string;
  onChange: (url: string) => void;
}

/**
 * Photo or logo upload. Saves straight to the profile (no need to press the
 * form's Save), and removes the contractor's previous uploads.
 */
export default function AvatarUpload({ profileId, value, label, onChange }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const save = async (url: string | null) => {
    const { error: saveError } = await supabase
      .from('hire_contractor_profiles')
      .update({ avatar_url: url, updated_at: new Date().toISOString() })
      .eq('id', profileId);
    if (saveError) throw saveError;
    onChange(url ?? '');
  };

  const removeOld = async (userId: string, keep?: string) => {
    const { data } = await supabase.storage.from(BUCKET).list(userId);
    const old = (data || []).map((f) => `${userId}/${f.name}`).filter((p) => p !== keep);
    if (old.length) await supabase.storage.from(BUCKET).remove(old);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG or WebP).');
      return;
    }
    setBusy(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth.user?.id;
      if (!userId) throw new Error('Please sign in again.');
      const blob = await resizeToJpeg(file);
      const path = `${userId}/avatar-${Date.now()}.jpg`;
      const { error: upError } = await supabase.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
      if (upError) throw upError;
      const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
      await save(pub.publicUrl);
      await removeOld(userId, path);
    } catch (e: any) {
      setError(e?.message || 'Upload failed. Please try again.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleRemove = async () => {
    setBusy(true);
    setError('');
    try {
      await save(null);
      const { data: auth } = await supabase.auth.getUser();
      if (auth.user?.id) await removeOld(auth.user.id);
    } catch (e: any) {
      setError(e?.message || 'Could not remove the photo.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="sm:col-span-2">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex items-center gap-4">
        {value ? (
          <img src={value} alt="Your profile photo" className="w-16 h-16 rounded-full object-cover border border-gray-200" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-100 border border-dashed border-gray-300" />
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <Upload className="h-4 w-4" />
          {busy ? 'Uploading…' : value ? 'Change photo' : 'Upload photo or logo'}
        </button>
        {value && !busy && (
          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </button>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP. It's cropped to a square and shown as a circle on your card.</p>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
