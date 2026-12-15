import { LineStudy } from '@/components/company/sections';
import { SiteShell } from '@/components/layout/site-shell';
import { staticMetadata } from '@/lib/seo';
import { applications } from '@/lib/applications';
import { ApplicationCard } from '@/components/applications/application-card';
import { Container } from '@/components/ui/primitives';
export const metadata = staticMetadata('/apps/');
export default function AppsPage() {
  return (
    <SiteShell pathname={'/apps/'}>
      <div className="portfolio">
        <Container>
          <section className="inner-hero illustrated">
            <div>
              <span className="eyebrow">Product directory</span>
              <h1>
                Our <em>apps.</em>
              </h1>
              <p>
                Explore what we’re building and check availability for your
                device.
              </p>
            </div>
            <LineStudy shape="apps" />
          </section>
          <section
            className="portfolio-list"
            aria-label="Application collection"
          >
            {applications.length ? (
              applications.map((app) => (
                <ApplicationCard key={app.slug} app={app} />
              ))
            ) : (
              <p>Our collection is taking shape.</p>
            )}
          </section>
          <div className="portfolio-note">
            <span className="eyebrow">The studio</span>
            <h2>How does a tool take shape?</h2>
            <p>
              Discover our approach to independent mobile application
              development.
            </p>
            <a className="studio-button secondary" href="/about/">
              Meet the studio
            </a>
          </div>
        </Container>
      </div>
    </SiteShell>
  );
}
