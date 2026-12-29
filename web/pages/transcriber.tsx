import React from 'react';
import ProductLanding from '../src/components/ProductLanding/ProductLanding';
import WebTranscriber from '../src/components/WebTools/WebTranscriber';

export default function TranscriberLandingPage() {
  return (
    <ProductLanding
      path="/transcriber"
      name="AI Transcriber"
      title="Free AI Transcriber: Audio to Text Online and on Android | FreeSurf"
      description="Free alternative to Otter.ai, Rev and Notta. Record or upload audio and get a transcript with speaker labels, in your browser with no sign-up, or on Android."
      eyebrow="FreeSurf Transcriber"
      headline="Free AI transcription with speaker labels"
      intro="Record your voice or upload an audio file right here and get the text back in seconds, free and without an account. When more than one person is talking, the transcript is split by speaker so you can see who said what. The Android app adds full timestamps and keeps your history on your phone."
      actions={[
        {
          label: 'Get it on Google Play',
          href: 'https://play.google.com/store/apps/details?id=tools.freesurf.transcriber',
        },
      ]}
      availabilityNote="iPhone version coming soon."
      steps={[
        { title: 'Record or import', body: 'Record in the app, or pick an audio file you already have.' },
        { title: 'Transcribe', body: 'The audio is turned into text and split by speaker, with timestamps.' },
        { title: 'Edit and share', body: 'Fix any word inline, switch to plain text, then copy or share it.' },
      ]}
      features={[
        { title: 'Speaker labels', body: 'Each part of the transcript is labelled with who is speaking, so multi-person conversations stay readable.' },
        { title: 'Timestamps', body: 'Jump back to the moment something was said.' },
        { title: 'Speaker view or plain text', body: 'Switch between a speaker-by-speaker view and one block of text.' },
        { title: 'Edit inline', body: 'Correct names and terms directly in the transcript.' },
        { title: 'Copy and share', body: 'Send the transcript to notes, email or chat in a tap.' },
        { title: 'History on your phone', body: 'Your recent transcripts are saved in the app so you can come back to them.' },
      ]}
      uses={[
        { title: 'Meeting notes', body: 'Keep a record of decisions and action items with who said them.' },
        { title: 'Interviews', body: 'Get a full transcript of a job, research or press interview.' },
        { title: 'Podcasts', body: 'Turn an episode into text for show notes and captions.' },
        { title: 'Client calls and site visits', body: 'Capture what a customer asked for, so nothing gets missed.' },
      ]}
      tool={<WebTranscriber />}
      about={[
        {
          heading: 'Free speech to text, in your browser or on your phone',
          paragraphs: [
            'FreeSurf Transcriber turns spoken audio into written text using an AI speech recognition model. On this page you can record straight from your computer or phone microphone, or upload a recording you already have, such as a voice memo, a Zoom or Teams export, a podcast clip or a lecture. The text appears below, ready to edit and copy.',
            'The web version is built for quick jobs: dictating an email, getting notes out of a voice memo, or pulling a quote from an interview. It also splits conversations by speaker. The Android app adds timestamps you can tap, inline editing per speaker, and keeps your transcripts on your phone so you can come back to them.',
          ],
        },
        {
          heading: 'Tips for an accurate transcript',
          paragraphs: [
            'Record in a quiet room and keep the microphone close to whoever is talking. Background music, fans and traffic make words harder to pick out. If several people are speaking, try not to talk over each other.',
            'The model detects the language automatically, so you do not need to choose one first. Names, brand names and technical terms are the most common mistakes, so skim the transcript and fix them before you share it.',
          ],
        },
        {
          heading: 'How much can I transcribe?',
          paragraphs: [
            'Each visitor gets 5 hours of audio a day on this page, and a single recording can run for up to two hours, which covers most meetings, lectures and interviews. The allowance resets every day at midnight UTC. There are no ads here and nothing to sign up for; the daily cap simply keeps the service running for everyone.',
          ],
        },
        {
          heading: 'A free alternative to Otter.ai, Rev and Notta',
          paragraphs: [
            "Most transcription services give you a small free allowance and then a subscription. Otter.ai's free plan covers 300 minutes a month, up to 30 minutes per conversation, and three imported files in total. Rev's free access includes 45 minutes of AI transcription a month. Here you get up to 5 hours a day, with no account.",
            "They do things we don't. Otter can join your Zoom, Teams and Google Meet calls and write as people talk. Rev has human transcribers, from $1.99 a minute, for when every word has to be right. Notta has its own meeting recorder. If you mostly have recordings to turn into text, ours will do the job for free.",
            "Plan details are from Otter's and Rev's pricing pages on December 29, 2026.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is the transcriber free?',
          answer: 'Yes. The web version on this page is free with no sign-up, up to 5 hours of audio a day. The Android app is also free, with optional upgrades inside the app.',
        },
        {
          question: 'Do I need to create an account?',
          answer: 'No. Press Start recording or Upload audio and you will get the text back. Nothing to sign up for.',
        },
        {
          question: 'Which audio files can I upload?',
          answer: 'Common formats such as MP3, M4A, WAV, WebM and OGG, up to 25 MB per file. Longer recordings can be split into parts.',
        },
        {
          question: 'Which languages does it understand?',
          answer: 'Nearly 100, including English, Spanish, French, German, Italian, Portuguese, Hindi, Japanese and Chinese. It is set to English; pick another language from the list, or choose Detect language.',
        },
        {
          question: 'Is my audio stored?',
          answer: 'No recording is saved on FreeSurf servers. Your audio goes to our speech recognition provider only long enough to produce the text. The AI processing section of the Privacy Policy explains this in full.',
        },
        {
          question: 'Does the web version label speakers?',
          answer: 'Yes. When the recording has more than one voice, the transcript is split into Speaker 1, Speaker 2 and so on, with the time each one starts talking.',
        },
        {
          question: 'Can I edit the transcript?',
          answer: 'Yes. The transcript appears in an editable box, so you can fix names or wording and then copy it.',
        },
        {
          question: 'Can it tell different speakers apart?',
          answer: 'Yes. The transcript is split into segments labelled by speaker, with timestamps.',
        },
        {
          question: 'Can I transcribe a recording I already have?',
          answer: 'Yes. Import an audio file instead of recording.',
        },
        {
          question: 'Is it available on iPhone?',
          answer: 'The Android app is on Google Play now. The iPhone version is coming soon.',
        },
      ]}
      footerTagline="FreeSurf Transcriber turns meetings, interviews and voice notes into text. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary."
      logo="/brand/transcriber.png"
      category="ProductivityApplication"
      operatingSystems="Android"
    />
  );
}
