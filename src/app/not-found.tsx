import { SiteShell } from '@/components/layout/site-shell';
import { Container } from '@/components/ui/primitives';
export default function NotFound() {
  return (
    <SiteShell pathname={'/404/'}>
      <div className="studio-inner">
        <Container>
          <section className="inner-hero split">
            <div>
              <span className="eyebrow">Error 404</span>
              <h1>Page not found</h1>
              <p className="inner-lead">
                This page may have moved or is not available yet.
              </p>
              <div className="studio-actions">
                <a className="studio-button" href="/">
                  Back to home
                </a>
                <a className="studio-button secondary" href="/apps/">
                  Browse applications
                </a>
              </div>
            </div>
            <div className="inner-art error-art" aria-hidden="true">
              <span>404</span>
            </div>
          </section>
        </Container>
      </div>
    </SiteShell>
  );
}
