import type { Metadata, Viewport } from 'next';
import { profile } from '@/data/content';
import { THEME_STORAGE_KEY } from '@/galaxy/palette';
import './globals.css';

/**
 * Public URL of the site, used for absolute og:url / link-preview URLs.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set automatically (and follows a custom domain once added).
 */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

/**
 * One-line pitch, shared by the SEO meta description, the link-preview card
 * (Slack, LinkedIn, WhatsApp) and the X card. The <title> already carries the
 * name and role, so this stays focused on what the work actually is.
 */
const description = `${profile.experience} building scalable web and mobile products - AI engineering, LLM integrations, RAG pipelines, and real-time systems with Socket.IO and WebRTC.`;

/** Link-preview image, 1200x630 (the 1.91:1 ratio Slack, LinkedIn and X expect). Lives in /public. */
const ogImage = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: `${profile.name} - ${profile.role}`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title: `${profile.name} - ${profile.role}`,
  description,
  openGraph: {
    title: `${profile.name} - ${profile.role}`,
    description,
    type: 'website',
    url: '/',
    siteName: profile.name,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} - ${profile.role}`,
    description,
    images: [ogImage],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#050505',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="normal" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="dark"||t==="normal")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
