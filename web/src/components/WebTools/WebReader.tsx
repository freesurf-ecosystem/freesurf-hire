import React, { useRef, useState } from 'react';
import { Play, Square, Loader2, Download } from 'lucide-react';
import { getTurnstileToken, WEB_TOOLS_API } from './turnstile';

const VOICES = [
  { id: 'af_heart', label: 'Heart (US, female)' },
  { id: 'af_bella', label: 'Bella (US, female)' },
  { id: 'am_michael', label: 'Michael (US, male)' },
  { id: 'am_adam', label: 'Adam (US, male)' },
  { id: 'bf_emma', label: 'Emma (UK, female)' },
  { id: 'bm_george', label: 'George (UK, male)' },
  { id: 'ef_dora', label: 'Dora (Spanish)' },
  { id: 'ff_siwis', label: 'Siwis (French)' },
  { id: 'if_sara', label: 'Sara (Italian)' },
  { id: 'pf_dora', label: 'Dora (Portuguese)' },
  { id: 'hf_alpha', label: 'Alpha (Hindi)' },
];

const MAX_CHARS = 20000;
const CHUNK = 1500;

// Splits on sentence ends so each request stays small and audio starts sooner.
function chunkText(text: string): string[] {
  const sentences = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*\s*/g) || [text];
  const out: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if ((cur + s).length > CHUNK && cur) {
      out.push(cur.trim());
      cur = '';
    }
    cur += s.length > CHUNK ? s.slice(0, CHUNK) : s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

// Joins the WAV parts into one file: keeps the first part's format header and
// concatenates every part's "data" chunk.
function mergeWavs(parts: Uint8Array[]): Blob {
  const findData = (b: Uint8Array) => {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    let off = 12;
    while (off + 8 <= b.length) {
      const id = String.fromCharCode(b[off], b[off + 1], b[off + 2], b[off + 3]);
      const size = v.getUint32(off + 4, true);
      if (id === 'data') return { start: off + 8, size: Math.min(size, b.length - off - 8), headerEnd: off };
      off += 8 + size + (size % 2);
    }
    return { start: 44, size: b.length - 44, headerEnd: 36 };
  };
  const first = findData(parts[0]);
  const pcm = parts.map((p) => {
    const d = findData(p);
    return p.subarray(d.start, d.start + d.size);
  });
  const total = pcm.reduce((n, p) => n + p.length, 0);
  const header = parts[0].slice(0, first.headerEnd + 8);
  const hv = new DataView(header.buffer);
  hv.setUint32(4, header.length - 8 + total, true);
  hv.setUint32(first.headerEnd + 4, total, true);
  return new Blob([header, ...pcm], { type: 'audio/wav' });
}

export default function WebReader() {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState('af_heart');
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [error, setError] = useState('');
  const [usage, setUsage] = useState<{ used: number; limit: number } | null>(null);
  const [progress, setProgress] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const partsRef = useRef<Uint8Array[]>([]);
  const botRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stopRef = useRef(false);

  const fetchChunk = async (chunk: string): Promise<{ url: string; bytes: Uint8Array }> => {
    const token = await getTurnstileToken(botRef.current!);
    const res = await fetch(`${WEB_TOOLS_API}/api/web/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Turnstile-Token': token },
      body: JSON.stringify({ text: chunk, voice }),
    });
    const data = await res.json().catch(() => ({}));
    if (data.usage) setUsage(data.usage);
    if (!res.ok) throw new Error(data.error || 'Could not read that text.');
    const bytes = b64ToBytes(data.audio_base64);
    return { url: URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' })), bytes };
  };

  const play = (url: string) =>
    new Promise<void>((resolve) => {
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });

  const start = async () => {
    setError('');
    const chunks = chunkText(text.trim());
    if (!chunks.length) return;
    stopRef.current = false;
    partsRef.current = [];
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl('');
    setStatus('loading');
    try {
      // Fetch the next chunk while the current one plays.
      let next = fetchChunk(chunks[0]);
      for (let i = 0; i < chunks.length; i++) {
        const { url, bytes } = await next;
        partsRef.current.push(bytes);
        if (stopRef.current) break;
        if (i + 1 < chunks.length) next = fetchChunk(chunks[i + 1]);
        setStatus('playing');
        setProgress(chunks.length > 1 ? `Part ${i + 1} of ${chunks.length}` : '');
        await play(url);
        URL.revokeObjectURL(url);
        if (stopRef.current) break;
        if (i + 1 < chunks.length) setStatus('loading');
      }
    } catch (e: any) {
      setError(e?.message || 'Something went wrong.');
    } finally {
      setStatus('idle');
      setProgress('');
      // Offer everything that was generated (all of it, or up to where they stopped).
      if (partsRef.current.length) setDownloadUrl(URL.createObjectURL(mergeWavs(partsRef.current)));
    }
  };

  const stop = () => {
    stopRef.current = true;
    audioRef.current?.pause();
    setStatus('idle');
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">Paste text and listen</h2>
      <p className="mt-1 text-sm text-gray-600">Choose a voice, press Read aloud, and the audio starts in a few seconds.</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
        rows={8}
        placeholder="Paste an article, an email or your own writing here…"
        className="mt-4 w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="mt-1 text-right text-xs text-gray-400">
        {text.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <select
          value={voice}
          onChange={(e) => setVoice(e.target.value)}
          disabled={status !== 'idle'}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900"
          aria-label="Voice"
        >
          {VOICES.map((v) => (
            <option key={v.id} value={v.id}>{v.label}</option>
          ))}
        </select>
        {status === 'idle' ? (
          <button
            type="button"
            onClick={start}
            disabled={!text.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Play className="h-4 w-4" /> Read aloud
          </button>
        ) : (
          <button
            type="button"
            onClick={stop}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-900 hover:bg-gray-50"
          >
            {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Square className="h-4 w-4" />}
            Stop
          </button>
        )}
        {progress && <span className="text-sm text-gray-500">{progress}</span>}
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {downloadUrl && status === 'idle' && (
        <a
          href={downloadUrl}
          download="freesurf-reader.wav"
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50"
        >
          <Download className="h-4 w-4" /> Download audio (.wav)
        </a>
      )}
      {usage && (
        <p className="mt-3 text-xs text-gray-500">
          {Math.max(0, usage.limit - usage.used).toLocaleString()} characters left today.
        </p>
      )}
      <div ref={botRef} className="mt-3" />
    </div>
  );
}
