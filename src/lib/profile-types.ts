/**
 * The profile's data. Only the block types the profile uses are here; add one together with its
 * renderer in components/profile-view.tsx.
 */
export type SocialPlatform = 'linkedin' | 'github' | 'website';

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
  /** The link's name; the platform's own name ("LinkedIn") when empty. */
  label?: string;
};

/** A job, a school or a project: what it was, where, and when. */
export type EntryConfig = {
  /** The role, degree or project. */
  title: string;
  /** The company, school or other place. */
  organization?: string;
  /** When it began: a month ('2024-03') or a year ('2015'). */
  start?: string;
  /** When it ended, in the same form; left out while it still goes on ("present"). */
  end?: string;
  /** Shown after the organisation: the kind of contract, a grade, a role in a project. */
  meta?: string;
  /** One paragraph per line; lines starting with "• " form a list. */
  description?: string;
  tags?: string[];
  url?: string;
};

export type Block =
  /** A section heading. With `timeline`, the dated entries under it make the /work-experience/ page. */
  | { type: 'header'; config: { title: string; timeline?: boolean } }
  | { type: 'entry'; config: EntryConfig }
  /** A titled text: one paragraph per line; lines starting with "• " form a list. */
  | { type: 'text'; config: { title?: string; text: string } }
  /** A contact button; `mailto:` and `tel:` links get the mail and phone icons. */
  | { type: 'contact'; config: { title: string; url: string } }
  | { type: 'social'; config: { links: SocialLink[] } };

export type ProfileBlock = { id: string; content: Block };

export type Profile = {
  displayName: string;
  /** "{years}" here and in `bio` stands for the full years since `careerStart`. */
  headline?: string;
  bio?: string;
  /**
   * The month work began, such as '2019-08'. Each visitor's browser works the years out again from
   * that day's date, so "{years}" never goes stale between builds.
   */
  careerStart?: string;
  companyName?: string;
  locationText?: string;
  /** A photo's address, such as /images/me.jpg; the initials show without one. */
  avatarUrl?: string;
  /** The contact block shown as the main button, beside the introduction. */
  preferredContactId?: string;
  /** The site's own address, for search engines and link previews. */
  siteUrl: string;
  blocks: ProfileBlock[];
};
