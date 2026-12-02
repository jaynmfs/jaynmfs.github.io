import { ProfileView } from '@/components/profile-view';
import { SiteFooter } from '@/components/site-footer';
import { profile } from '@/content/profile';
import { experienceYears, fillYears } from '@/lib/experience';

/** Structured data, so search engines read the page as one person's profile. */
function personJsonLd() {
  const links = profile.blocks.flatMap(({ content }) =>
    content.type === 'social' ? content.config.links.map((link) => link.url) : [],
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: profile.siteUrl,
    mainEntity: {
      '@type': 'Person',
      name: profile.displayName,
      jobTitle: profile.headline?.split(' · ')[0],
      description: profile.bio && fillYears(profile.bio, experienceYears(profile)),
      image: new URL(profile.avatarUrl ?? '/assets/img/favicon.png', profile.siteUrl).href,
      url: profile.siteUrl,
      ...(profile.companyName && {
        worksFor: { '@type': 'Organization', name: profile.companyName },
      }),
      ...(profile.locationText && {
        address: { '@type': 'PostalAddress', addressLocality: profile.locationText },
      }),
      sameAs: links,
    },
  };
}

export default function HomePage() {
  // Escapes "<" so the text can never close the script element.
  const jsonLd = JSON.stringify(personJsonLd()).replace(/</g, '\\u003c');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <ProfileView
        profile={profile}
        footer={<SiteFooter name={profile.displayName} current="/" />}
      />
    </>
  );
}
