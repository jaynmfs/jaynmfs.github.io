import { fullYearsSince } from './dates';
import type { EntryConfig, Profile } from './profile-types';

/** The work timeline's address. */
export const timelinePath = '/work-experience/';

/** Stands for the full years since `careerStart` in the headline and introduction. */
export const yearsPlaceholder = '{years}';

/** The full years of work on the day the page is built; the browser works it out again. */
export function experienceYears(profile: Profile, now = new Date()) {
  return profile.careerStart ? fullYearsSince(profile.careerStart, now) : undefined;
}

/** The text with the years written in, for what cannot change in a browser: link previews and
    search results. */
export function fillYears(text: string, years: number | undefined) {
  return years === undefined ? text : text.split(yearsPlaceholder).join(String(years));
}

export type TimelineEntry = EntryConfig & { id: string; start: string };

/** The heading marked `timeline` and the dated entries under it, in the order they are listed. */
export function timelineSection(profile: Profile) {
  const index = profile.blocks.findIndex(
    ({ content }) => content.type === 'header' && content.config.timeline,
  );
  const heading = profile.blocks[index];
  if (!heading || heading.content.type !== 'header') return undefined;
  const after = profile.blocks.slice(index + 1);
  const next = after.findIndex(({ content }) => content.type === 'header');
  const entries = (next < 0 ? after : after.slice(0, next)).flatMap(({ id, content }) =>
    content.type === 'entry' && content.config.start
      ? [{ ...content.config, id, start: content.config.start } satisfies TimelineEntry]
      : [],
  );
  return { id: heading.id, title: heading.content.config.title, entries };
}
