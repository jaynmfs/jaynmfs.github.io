/*
 * Icons for links. The GitHub mark is from Simple Icons (CC0 1.0); the LinkedIn "in" is a plain
 * drawing. Marks identify where a link goes; they are not recoloured beyond the text colour.
 */
import { Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import type { SocialPlatform } from '@/lib/profile-types';

const brandPaths: Record<Exclude<SocialPlatform, 'website'>, string> = {
  linkedin:
    'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM5.5 9.5v9h3v-9ZM7 5a1.75 1.75 0 1 0 0 3.5A1.75 1.75 0 0 0 7 5ZM10.5 9.5v9h3v-4.75c0-1.3.7-2 1.7-2s1.55.7 1.55 2v4.75h3v-5.4c0-2.65-1.45-3.85-3.45-3.85-1.25 0-2.2.55-2.8 1.4V9.5Z',
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
};

/** A platform's mark, sized by the surrounding text and coloured by it. Always decorative. */
export function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === 'website') return <Globe className="icon" aria-hidden="true" />;
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={brandPaths[platform]}
        fill="currentColor"
        fillRule={platform === 'linkedin' ? 'evenodd' : undefined}
      />
    </svg>
  );
}

/** The icon of a contact link: mail, phone or a speech bubble. */
export function ContactIcon({ url }: { url: string }) {
  const Icon = url.startsWith('mailto:') ? Mail : url.startsWith('tel:') ? Phone : MessageCircle;
  return <Icon className="icon" aria-hidden="true" />;
}
