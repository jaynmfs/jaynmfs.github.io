import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import './globals.css';
import './profile.css';
import { Mascot } from '@/components/mascot';
import { profile } from '@/content/profile';
import { experienceYears, fillYears } from '@/lib/experience';
import { shareImage } from '@/lib/site';

const role = profile.headline?.split(' · ')[0];
const title = role ? `${profile.displayName} — ${role}` : profile.displayName;
// Link previews and search results show the years as of the last build.
const description = fillYears(profile.bio || profile.headline || '', experienceYears(profile))
  .replace(/\s+/g, ' ')
  .slice(0, 200);
const image = { ...shareImage, alt: title };
const contact = profile.blocks.find(({ id }) => id === profile.preferredContactId)?.content;
const contactUrl = contact?.type === 'contact' ? contact.config.url : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  authors: [{ name: profile.displayName, url: profile.siteUrl }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'profile',
    title,
    description,
    url: '/',
    siteName: profile.displayName,
    locale: 'en_US',
    images: [image],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
  icons: { icon: '/assets/img/favicon.png', apple: '/assets/img/favicon.png' },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Mascot name={profile.displayName} contactUrl={contactUrl} />
      </body>
    </html>
  );
}
