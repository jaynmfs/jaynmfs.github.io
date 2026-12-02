import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { Period } from '@/components/period';
import { SiteFooter } from '@/components/site-footer';
import { YearsSince } from '@/components/years-since';
import { profile } from '@/content/profile';
import { lengthText, monthsBetween } from '@/lib/dates';
import { experienceYears, timelinePath, timelineSection } from '@/lib/experience';
import { shareImage } from '@/lib/site';
import './timeline.css';

const section = timelineSection(profile);
const entries = section?.entries ?? [];
const years = experienceYears(profile);
const title = `Work timeline — ${profile.displayName}`;
const description = `${profile.displayName}’s roles${
  years === undefined ? '' : ` over ${years}+ years`
}: ${entries.map((entry) => [entry.title, entry.organization].filter(Boolean).join(', ')).join('; ')}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: timelinePath },
  openGraph: {
    type: 'profile',
    title,
    description,
    url: timelinePath,
    siteName: profile.displayName,
    locale: 'en_US',
    images: [{ ...shareImage, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
};

/**
 * The work timeline: the dated entries of the profile's timeline section, newest first, on a line
 * with a dot for each. The current role's dot is filled. Each links to its card on the profile.
 */
export default function WorkTimelinePage() {
  return (
    <main id="main-content" className="page">
      <article className="profile subpage" aria-labelledby="page-title">
        <div className="cover" aria-hidden="true" />
        <div className="subpage-content">
          <header className="page-head">
            <a className="back-link" href="/">
              <ArrowLeft className="icon" aria-hidden="true" />
              Profile
            </a>
            <h1 id="page-title">Work timeline</h1>
            <p className="headline">
              {profile.displayName}
              {profile.careerStart && years !== undefined && (
                <>
                  {' · '}
                  <YearsSince since={profile.careerStart} built={years} />+ years
                </>
              )}
              {' · '}
              {entries.length} {entries.length === 1 ? 'role' : 'roles'}
            </p>
          </header>
          <ol className="timeline">
            {entries.map((entry) => {
              const months = entry.end ? monthsBetween(entry.start, entry.end) : undefined;
              const place = [entry.organization, entry.meta].filter(Boolean).join(' · ');
              return (
                <li key={entry.id} className="timeline-item" data-current={!entry.end || undefined}>
                  <div className="timeline-head">
                    <h2>{entry.title}</h2>
                    {place && <p className="card-org">{place}</p>}
                  </div>
                  <p className="timeline-when">
                    <Period start={entry.start} end={entry.end} />
                    {months ? <span className="timeline-length">{lengthText(months)}</span> : null}
                  </p>
                  <div className="timeline-body">
                    {entry.tags?.length ? <p className="tags">{entry.tags.join(' / ')}</p> : null}
                    {entry.description && (
                      <a className="timeline-more" href={`/#${entry.id}`}>
                        What I did
                        <span className="sr-only">
                          {' '}
                          as {entry.title}
                          {entry.organization && ` at ${entry.organization}`}
                        </span>
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <SiteFooter name={profile.displayName} current={timelinePath} />
      </article>
    </main>
  );
}
