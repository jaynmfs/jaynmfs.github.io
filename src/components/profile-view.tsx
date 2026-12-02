/*
 * The profile page: a band at the top, the introduction with the photo, the contact links, then
 * the blocks from content/profile.ts, one column of section headings and cards. On wide pages the
 * contact links and a list of the sections stay in a column on the right while the page scrolls.
 */
import type { ReactNode } from 'react';
import { MapPin } from 'lucide-react';
import { experienceYears, timelinePath, yearsPlaceholder } from '@/lib/experience';
import type { Block, Profile, SocialLink } from '@/lib/profile-types';
import { ContactIcon, SocialIcon } from './icons';
import { Period } from './period';
import { ProfileAvatar } from './profile-avatar';
import { RichText } from './rich-text';
import { SectionNav } from './section-nav';
import { YearsSince } from './years-since';

const platformLabels: Record<SocialLink['platform'], string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
  website: 'Website',
};

/** Text with "{years}" shown as the years since `careerStart`, kept current in the browser. */
function WithYears({ text, profile }: { text: string; profile: Profile }) {
  const since = profile.careerStart;
  const years = experienceYears(profile);
  if (!since || years === undefined) return text;
  return text
    .split(yearsPlaceholder)
    .flatMap((part, index) =>
      index === 0 ? [part] : [<YearsSince key={index} since={since} built={years} />, part],
    );
}

/** A card: the head (title and place), the period beside it on wide pages, then the text. */
function Card({ url, children }: { url?: string; children: ReactNode }) {
  return url ? (
    <a href={url} className="card" target="_blank" rel="noopener noreferrer">
      {children}
      <span className="link-hint" aria-hidden="true">
        ↗
      </span>
    </a>
  ) : (
    <section className="card">{children}</section>
  );
}

function Tags({ tags }: { tags?: string[] }) {
  return tags?.length ? <p className="tags">{tags.join(' / ')}</p> : null;
}

function SocialLinks({ links }: { links: SocialLink[] }) {
  return links.map((link) => (
    <a
      key={link.url}
      className="quick-link"
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SocialIcon platform={link.platform} />
      {link.label || platformLabels[link.platform]}
    </a>
  ));
}

/** Section ids drop "section-", so the work section is at #work-experience. */
function anchorId(id: string, block: Block) {
  return block.type === 'header' ? id.replace(/^section-/, '') : id;
}

function ProfileBlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'header':
      return (
        <div className="section-head">
          <h2 className="section-title">{block.config.title}</h2>
          {block.config.timeline && (
            <a className="section-link" href={timelinePath}>
              View timeline
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      );
    case 'contact':
      return (
        <a className="cta" href={block.config.url} rel="noreferrer">
          <span className="cta-label">
            <ContactIcon url={block.config.url} />
            {block.config.title}
          </span>
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      );
    case 'entry': {
      const { title, organization, meta, start, end, description, tags, url } = block.config;
      const place = [organization, meta].filter(Boolean).join(' · ');
      return (
        <Card url={url}>
          <div className="card-head">
            <h3>{title}</h3>
            {place && <p className="card-org">{place}</p>}
          </div>
          {start && (
            <p className="card-aside">
              <Period start={start} end={end} />
            </p>
          )}
          {(description || tags?.length) && (
            <div className="card-body">
              {description && <RichText text={description} />}
              <Tags tags={tags} />
            </div>
          )}
        </Card>
      );
    }
    case 'text':
      return (
        <section className="card">
          {block.config.title && (
            <div className="card-head">
              <h3>{block.config.title}</h3>
            </div>
          )}
          <div className="card-body">
            <RichText text={block.config.text} />
          </div>
        </section>
      );
    case 'social':
      // Social links sit in the row under the main contact button instead.
      return null;
    default:
      return block satisfies never;
  }
}

export function ProfileView({ profile, footer }: { profile: Profile; footer?: ReactNode }) {
  const company = [profile.companyName, profile.locationText].filter(Boolean).join(' · ');
  const primary = profile.blocks.find(
    ({ id, content }) => id === profile.preferredContactId && content.type === 'contact',
  );
  // The row under the main button gathers the other contacts and the social links, in the order
  // they are listed.
  const quickBlocks = profile.blocks.filter(
    ({ id, content }) =>
      (content.type === 'contact' && id !== primary?.id) || content.type === 'social',
  );
  const quick = new Set(quickBlocks.map(({ id }) => id));
  const listed = profile.blocks.filter(({ id }) => id !== primary?.id && !quick.has(id));
  const sections = listed.flatMap(({ id, content }) =>
    content.type === 'header' ? [{ id: anchorId(id, content), title: content.config.title }] : [],
  );
  const hasTimeline = listed.some(
    ({ content }) => content.type === 'header' && content.config.timeline,
  );
  return (
    <main id="main-content" className="page">
      <article className="profile" aria-label={`${profile.displayName}, profile`}>
        <div className="cover" aria-hidden="true" />
        <div className="layout">
          <header className="identity">
            <ProfileAvatar src={profile.avatarUrl} name={profile.displayName} />
            <h1>{profile.displayName}</h1>
            {profile.headline && (
              <p className="headline">
                <WithYears text={profile.headline} profile={profile} />
              </p>
            )}
            {profile.bio && (
              <p className="bio">
                <WithYears text={profile.bio} profile={profile} />
              </p>
            )}
            {company && (
              <p className="location">
                <MapPin className="icon" aria-hidden="true" />
                {company}
              </p>
            )}
          </header>
          <div className="side">
            {(primary || quick.size > 0) && (
              <section className="actions" aria-label="Contact options">
                {primary && <ProfileBlockView block={primary.content} />}
                {quick.size > 0 && (
                  <div className="quick-links">
                    {quickBlocks.map(({ id, content }) =>
                      content.type === 'contact' ? (
                        <a
                          key={id}
                          className="quick-link"
                          href={content.config.url}
                          rel="noreferrer"
                        >
                          <ContactIcon url={content.config.url} />
                          {content.config.title}
                        </a>
                      ) : content.type === 'social' ? (
                        <SocialLinks key={id} links={content.config.links} />
                      ) : null,
                    )}
                  </div>
                )}
              </section>
            )}
            {sections.length > 0 && (
              <SectionNav
                sections={sections}
                timelineHref={hasTimeline ? timelinePath : undefined}
              />
            )}
          </div>
          <div className="blocks">
            {listed.map(({ id, content }) => (
              <div key={id} id={anchorId(id, content)} data-block-type={content.type}>
                <ProfileBlockView block={content} />
              </div>
            ))}
          </div>
        </div>
        {footer}
      </article>
    </main>
  );
}
