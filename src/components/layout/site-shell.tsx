import type { ReactNode } from 'react';
import { Directory } from '../company/sections';
import { Brand } from './brand';
import { ThemeSwitch } from './theme-switch';
import { Container } from '../ui/primitives';
import { company } from '@/config/company';
import { NavigationLinks } from './navigation-links';
export function SiteShell({
  children,
  pathname,
}: {
  children: ReactNode;
  pathname: string;
}) {
  return (
    <>
      <a className="studio-skip" href="#main">
        Skip to content
      </a>
      <header className="studio-header">
        <Container>
          <div className="studio-nav">
            <Brand />
            <nav className="company-desktop-nav" aria-label="Main navigation">
              <NavigationLinks pathname={pathname} />
            </nav>
            <div className="company-nav-actions">
              <ThemeSwitch />
              <details className="company-mobile-menu">
                <summary aria-label="Menu">
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </summary>
                <nav aria-label="Mobile navigation">
                  <NavigationLinks pathname={pathname} />
                </nav>
              </details>
            </div>
          </div>
        </Container>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="studio-footer">
        <Container>
          <div className="company-footer-grid">
            <div>
              <Brand />
              <p className="studio-muted">
                An independent studio building practical mobile apps.
              </p>
            </div>
            <nav aria-label="Footer navigation">
              <span className="eyebrow">Explore</span>
              <NavigationLinks pathname={pathname} />
            </nav>
            <Directory />
            <div className="footer-contact">
              <span className="eyebrow">Connect</span>
              <a href={'mailto:' + company.support}>Email support</a>
              <a href={company.github}>GitHub</a>
            </div>
          </div>
          <div className="footer-baseline">
            <small className="studio-muted">© 2026 Softra Dev Studio</small>
            <small className="studio-muted">Design & engineering</small>
          </div>
        </Container>
      </footer>
    </>
  );
}
