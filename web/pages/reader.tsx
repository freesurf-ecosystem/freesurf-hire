import React from 'react';
import ProductLanding from '../src/components/ProductLanding/ProductLanding';
import WebReader from '../src/components/WebTools/WebReader';

export default function ReaderLandingPage() {
  return (
    <ProductLanding
      path="/reader"
      name="AI Natural Voice Reader"
      title="Free Text to Speech Online with Natural AI Voices | FreeSurf Reader"
      description="Free alternative to Speechify and NaturalReader. Paste any text and hear it in a natural AI voice, no sign-up. The Android app adds PDFs and saved recordings."
      eyebrow="FreeSurf Reader"
      headline="Listen to any text in a natural voice"
      intro="Paste an article, an email or your own writing below and hear it read aloud in a natural-sounding AI voice, free and without an account. The Android app adds PDF import, speed control and saved recordings for listening on the go."
      actions={[
        {
          label: 'Get it on Google Play',
          href: 'https://play.google.com/store/apps/details?id=tools.freesurf.reader',
        },
      ]}
      availabilityNote="iPhone version coming soon."
      steps={[
        { title: 'Add your text', body: 'Paste text, or import a PDF or TXT file.' },
        { title: 'Pick a voice', body: 'Choose from natural AI voices in several languages and accents.' },
        { title: 'Listen', body: 'Play, pause, skip and change the speed as you go.' },
      ]}
      features={[
        { title: 'Natural AI voices', body: 'Voices that sound like a person reading, not a robot, with American, British and other accents.' },
        { title: 'Several languages', body: 'Including English, Spanish, French, Italian, Portuguese, German, Hindi and Polish.' },
        { title: 'Speed control', body: 'Slow it down to follow along or speed it up to get through more.' },
        { title: 'PDF and text import', body: 'Open documents directly instead of copying and pasting.' },
        { title: 'Seek and progress', body: 'Jump forward or back and see how far through you are.' },
        { title: 'Save for later', body: 'Keep recordings in the app to replay without generating them again.' },
      ]}
      uses={[
        { title: 'Reading on the go', body: 'Listen to articles and documents while driving or walking.' },
        { title: 'Proofreading', body: 'Hear your own writing read back to catch mistakes your eyes skip.' },
        { title: 'Studying', body: 'Turn notes and readings into audio you can review anywhere.' },
        { title: 'Easier reading', body: 'Helpful for tired eyes, dyslexia, or anyone who takes in information better by ear.' },
      ]}
      tool={<WebReader />}
      about={[
        {
          heading: 'Text to speech that sounds like a person',
          paragraphs: [
            'FreeSurf Reader turns written text into spoken audio using a modern AI voice model. Older text to speech voices sound flat and robotic. These voices pause at commas, rise at questions and read long passages in a natural rhythm, so you can listen for a long time without it grating.',
            'On this page you can paste up to 20,000 characters at a time, choose from American, British, Spanish, French, Italian, Portuguese and Hindi voices, and press play. Long text is read in parts, and the next part is prepared while the current one plays.',
          ],
        },
        {
          heading: 'Listening instead of reading',
          paragraphs: [
            'Hearing text read aloud helps when your eyes are tired, when you are doing something else with your hands, or when you take in information better by ear. Many people with dyslexia or ADHD find it easier to follow along with audio. Writers use it to proofread: hearing your own words makes missing words and clumsy sentences stand out.',
            'For longer documents, the Android app lets you import a PDF or text file, change the reading speed, skip back and forth, and save the audio to listen again later without generating it twice.',
          ],
        },
        {
          heading: 'Daily listening allowance',
          paragraphs: [
            'You can listen to 100,000 characters a day here, which works out to roughly 15,000 words or about two hours of speech: enough for several long articles or a few book chapters. The count resets at midnight UTC. No login is required; the limit exists so a handful of heavy users cannot use up the voice service for everyone else.',
          ],
        },
        {
          heading: 'Comparing Speechify and NaturalReader?',
          paragraphs: [
            "Speechify and NaturalReader are two of the best-known apps for listening to text. FreeSurf Reader is a free alternative for the simple case: you have some text and want to hear it now, in a natural voice, without signing up.",
            "Speechify has a free plan with 10 standard voices and speeds up to 1.5x. Its Premium plan costs $139 a year and is far bigger than ours: more than 400 voices in over 60 languages, browser extensions, and a library that follows you across your devices. If you listen for hours every day, that may be worth paying for. (Checked on Speechify's pricing page, December 29, 2026.)",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is FreeSurf Reader free?',
          answer: 'Yes. The web reader on this page is free with no sign-up, up to 100,000 characters a day. The Android app is free too; a subscription in the app removes ads.',
        },
        {
          question: 'Do I need an account to use it?',
          answer: 'No. Paste your text, choose a voice and press Read aloud.',
        },
        {
          question: 'How much text can I paste?',
          answer: 'Up to 20,000 characters at a time, which is about 3,000 words. For longer documents, read them in sections or use the Android app.',
        },
        {
          question: 'Can I download the audio?',
          answer: 'Not on the web version yet. The Android app saves recordings so you can replay them.',
        },
        {
          question: 'Is the text I paste stored?',
          answer: 'Pasted text is not saved by FreeSurf. It is passed to the voice model that creates the audio and then discarded on our side. Details are in the AI processing part of the Privacy Policy.',
        },
        {
          question: 'Can it read PDFs?',
          answer: 'In the Android app, yes: import a PDF or TXT file. On this page, copy the text out of the PDF and paste it in.',
        },
        {
          question: 'Which languages does it support?',
          answer: 'English (American and British voices), Spanish, French, Italian, Portuguese, German, Hindi and Polish.',
        },
        {
          question: 'Is it available on iPhone?',
          answer: 'The Android app is on Google Play now. The iPhone version is coming soon.',
        },
      ]}
      footerTagline="FreeSurf Reader reads any text aloud in natural AI voices. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary."
      logo="/brand/reader.png"
      category="UtilitiesApplication"
      operatingSystems="Android"
    />
  );
}
