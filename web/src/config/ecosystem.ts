export type ToolStatus = 'Live' | 'Beta' | 'Planned';

export interface EcosystemTool {
  name: string;
  href?: string;
  host: string;
  status: ToolStatus;
  description: string;
}

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    name: 'Invoices',
    href: 'https://free.surf/invoices',
    host: 'free.surf/invoices',
    status: 'Live',
    description: 'Create and send free invoices.',
  },
  {
    name: 'Link-in-bio',
    href: 'https://free.surf/links',
    host: 'free.surf/links',
    status: 'Live',
    description: 'One link-in-bio page for everything you do.',
  },
  {
    name: 'Social Media Scheduler',
    href: 'https://free.surf/post',
    host: 'free.surf/post',
    status: 'Beta',
    description: 'Cross-post to your networks at once.',
  },
  {
    name: 'Meeting Transcriber',
    href: 'https://free.surf/transcriber',
    host: 'free.surf/transcriber',
    status: 'Live',
    description: 'Record, transcribe, and summarize audio.',
  },
  {
    name: 'Voice Reader',
    href: 'https://free.surf/reader',
    host: 'free.surf/reader',
    status: 'Live',
    description: 'A distraction-free reader with read-aloud.',
  },
  {
    name: 'AI Calorie Tracker',
    href: 'https://free.surf/calories',
    host: 'free.surf/calories',
    status: 'Live',
    description: 'Snap a photo to track calories.',
  },
];

export const ECOSYSTEM_GITHUB = 'https://github.com/freesurf-ecosystem';
