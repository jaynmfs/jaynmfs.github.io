import { timelinePath } from '@/lib/experience';

const links = [
  { href: '/', label: 'Profile' },
  { href: timelinePath, label: 'Work timeline' },
  { href: '/archive/cv/', label: 'CV, 2025' },
];

/** The copyright line and the site's other pages, leaving out the page it sits on. */
export function SiteFooter({ name, current }: { name: string; current: string }) {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {name}
      </p>
      <nav aria-label="Other pages">
        {links
          .filter(({ href }) => href !== current)
          .map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
      </nav>
    </footer>
  );
}
