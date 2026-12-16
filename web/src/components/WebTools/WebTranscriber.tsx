import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Upload, Loader2, Copy, Check, Download, Trash2 } from 'lucide-react';
import { getTurnstileToken, TRANSCRIBER_API } from './turnstile';

// Two hours per recording. At 24 kbps Opus that is about 21 MB, under the 25 MB
// upload cap. The daily allowance is separate.
const MAX_RECORD_SECONDS = 2 * 60 * 60;
const MAX_BYTES = 25 * 1024 * 1024;

// The languages the speech model supports, same set as the Transcriber app.
// "jw" is the model's code for Javanese.
const LANGUAGE_CODES = 'af am ar as az ba be bg bn bo br bs ca cs cy da de el en es et eu fa fi fo fr gl gu ha he hi hr ht hu hy id is it ja jw ka kk km kn ko la lb ln lo lt lv mg mk ml mn mr ms mt my ne nl nn no oc pa pl ps pt ro ru sa sd si sk sl sn so sq sr su sv sw ta te tg th tk tl tr tt uk ur uz vi yi yo zh'.split(' ');
function languageOptions(): { code: string; name: string }[] {
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames(['en'], { type: 'language' });
  } catch {
    names = null;
  }
  return LANGUAGE_CODES.map((code) => ({
    code,
    name: code === 'jw' ? 'Javanese' : names?.of(code) || code,
  })).sort((a, b) => a.name.localeCompare(b.name));
}

function fmt(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

// "Speaker 1 (0:00): ..." blocks when the model found more than one speaker,
// merging consecutive segments from the same person. Plain text otherwise.
function formatTranscript(data: { text?: string; segments?: { speaker: string | number; start: number; text: string }[] }): string {
  const segs = (data.segments || []).filter((s) => s.text);
  const speakers = Array.from(new Set(segs.map((s) => String(s.speaker))));
  if (speakers.length < 2) return (data.text || '').trim();
  const label = (sp: string | number) => `Speaker ${speakers.indexOf(String(sp)) + 1}`;
  const blocks: { speaker: string; start: number; text: string }[] = [];
  for (const s of segs) {
    const last = blocks[blocks.length - 1];
    if (last && last.speaker === label(s.speaker)) last.text += ` ${s.text}`;
    else blocks.push({ speaker: label(s.speaker), start: s.start, text: s.text });
  }
  return blocks.map((b) => `${b.speaker} (${fmt(b.start)}): ${b.text}`).join('\n\n');
}

function pickMime(): string {
  const options = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  for (const m of options) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) return m;
  }
  return '';
}

export default function WebTranscriber() {
  const [state, setState] = useState<'idle' | 'recording' | 'working'>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [usage, setUsage] = useState<{ used: number; limit: number } | null>(null);
  // English by default to match the page language; translated pages can pass their own.
  const [language, setLanguage] = useState('en');
  const [languages] = useState(languageOptions);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    recorderRef.current?.stream.getTracks().forEach((t) => t.stop());
  }, []);

  const send = async (blob: Blob) => {
    setError('');
    if (blob.size > MAX_BYTES) {
      setError('That file is too large (25 MB max). Try a shorter recording.');
      return;
    }
    setState('working');
    try {
      const token = await getTurnstileToken(botRef.current!);
      const res = await fetch(`${TRANSCRIBER_API}/web/transcribe?language=${encodeURIComponent(language)}`, {
        method: 'POST',
        headers: { 'Content-Type': blob.type || 'audio/webm', 'X-Turnstile-Token': token },
        body: blob,
      });
      const data = await res.json().catch(() => ({}));
      if (data.usage) setUsage(data.usage);
      if (!res.ok) throw new Error(data.error || 'Transcription failed.');
      const text = formatTranscript(data);
      setTranscript((prev) => (prev ? `${prev}\n\n${text}` : text) || prev);
      if (!text) setError('No speech was detected in that recording.');
    } catch (e: any) {
      setError(e?.message || 'Something went wrong.');
    } finally {
      setState('idle');
    }
  };

  const startRecording = async () => {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Recording is not supported in this browser. You can upload an audio file instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = pickMime();
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 24000 } : undefined);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (timerRef.current) window.clearInterval(timerRef.current);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        void send(blob);
      };
      recorderRef.current = recorder;
      recorder.start(1000);
      setElapsed(0);
      setState('recording');
      const started = Date.now();
      timerRef.current = window.setInterval(() => {
        const secs = (Date.now() - started) / 1000;
        setElapsed(secs);
        if (secs >= MAX_RECORD_SECONDS) recorder.stop();
      }, 250);
    } catch {
      setError('Microphone access was blocked. Allow it in your browser and try again.');
    }
  };

  const stopRecording = () => recorderRef.current?.state === 'recording' && recorderRef.current.stop();

  const downloadTxt = () => {
    const url = URL.createObjectURL(new Blob([transcript], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `freesurf-transcript-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: the text is still selectable.
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">Record or upload audio</h2>
      <p className="mt-1 text-sm text-gray-600">
        Record from your microphone or upload an audio file, and get the text back. No sign-up needed.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          disabled={state !== 'idle'}
          aria-label="Spoken language"
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900"
        >
          <option value="auto">Detect language</option>
          {languages.map((l) => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>
        {state === 'recording' ? (
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
          >
            <Square className="h-4 w-4" /> Stop and transcribe
          </button>
        ) : (
          <button
            type="button"
            onClick={startRecording}
            disabled={state === 'working'}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Mic className="h-4 w-4" /> Start recording
          </button>
        )}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={state !== 'idle'}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-900 hover:bg-gray-50 disabled:opacity-50"
        >
          <Upload className="h-4 w-4" /> Upload audio
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="audio/*,video/mp4,video/webm"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void send(f);
            e.target.value = '';
          }}
        />
        {state === 'recording' && (
          <span className="inline-flex items-center gap-2 text-sm text-red-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" /> Recording {fmt(elapsed)}
          </span>
        )}
        {state === 'working' && (
          <span className="inline-flex items-center gap-2 text-sm text-gray-600">
            <Loader2 className="h-4 w-4 animate-spin" /> Transcribing…
          </span>
        )}
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {transcript && (
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Transcript</span>
            <span className="flex items-center">
            <button type="button" onClick={copy} className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" onClick={downloadTxt} className="ml-4 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
              <Download className="h-4 w-4" /> Download .txt
            </button>
            <button
              type="button"
              onClick={() => {
                setTranscript('');
                setError('');
              }}
              className="ml-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" /> Clear
            </button>
            </span>
          </div>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            rows={8}
            className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {usage && (
        <p className="mt-3 text-xs text-gray-500">
          About {Math.max(0, Math.floor((usage.limit - usage.used) / 60))} minutes of transcription left today.
        </p>
      )}
      <p className="mt-3 text-xs text-gray-400">
        Audio is sent to our AI provider to be transcribed and is not kept by FreeSurf. See the{' '}
        <a href="/privacy#ai-processing" className="underline">Privacy Policy</a>.
      </p>
      <div ref={botRef} className="mt-3" />
    </div>
  );
}
