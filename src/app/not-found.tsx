import type { Metadata } from 'next';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: `Page not found — ${profile.displayName}`,
  robots: { index: false, follow: true },
};

/** GitHub Pages serves this as 404.html for every address the site does not have. */
export default function NotFound() {
  return (
    <main id="main-content" className="page">
      <article className="profile">
        <div className="cover" aria-hidden="true" />
        <div className="layout">
          <header className="identity">
            <h1>Page not found</h1>
            <p className="headline">This address is not part of {profile.displayName}’s site.</p>
          </header>
          <div className="side">
            <div className="actions">
              <a className="cta" href="/">
                <span className="cta-label">Go to the profile</span>
                <span className="cta-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
