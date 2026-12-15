import { LineStudy } from '@/components/company/sections';
import { SiteShell } from '@/components/layout/site-shell';
import { staticMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/primitives';
import { company } from '@/config/company';
export const metadata = staticMetadata('/contact/');
export default function ContactPage() {
  return (
    <SiteShell pathname="/contact/">
      <Container>
        <section className="inner-hero illustrated">
          <div>
            <span className="eyebrow">Contact & support</span>
            <h1>
              Write to <em>us.</em>
            </h1>
            <p className="lead">
              Questions about an app, feedback on the site, or an idea for a
              tool? Your message goes directly to the studio.
            </p>
          </div>
          <LineStudy shape="mail" />
        </section>
        <section className="product-row">
          <h2>Email support</h2>
          <div>
            <strong>{company.support}</strong>
            <p>
              For app questions, include the app name and your device model.
              Please leave out passwords, private photos and personal records.
            </p>
            <a className="studio-button" href={'mailto:' + company.support}>
              Email the studio
            </a>
          </div>
        </section>
        <section className="product-row">
          <h2>GitHub</h2>
          <div>
            <p>
              Explore the studio’s public repositories and follow development
              activity.
            </p>
            <a className="text-link" href={company.github}>
              Visit GitHub ↗
            </a>
          </div>
        </section>
      </Container>
    </SiteShell>
  );
}
