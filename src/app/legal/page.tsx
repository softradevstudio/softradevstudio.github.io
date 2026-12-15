import { LineStudy } from '@/components/company/sections';
import { SiteShell } from '@/components/layout/site-shell';
import { staticMetadata } from '@/lib/seo';
import { legalDocuments } from '@/lib/legal';
import { Container } from '@/components/ui/primitives';
export const metadata = staticMetadata('/legal/');
export default function LegalDirectory() {
  return (
    <SiteShell pathname={'/legal/'}>
      <div className="studio-inner">
        <Container>
          <section className="inner-hero illustrated">
            <div>
              <span className="eyebrow">Document directory</span>
              <h1>
                Legal<em>.</em>
              </h1>
              <p className="inner-lead">
                Approved application privacy policies and terms of service.
              </p>
            </div>
            <LineStudy shape="paper" />
          </section>
          <section className="product-row legal-directory">
            <h2>Application documents</h2>
            {legalDocuments.length ? (
              <ul>
                {legalDocuments.map((d) => (
                  <li key={d.href}>
                    <a href={d.href}>
                      {d.appName} — {d.title}
                    </a>
                    <p className="studio-muted">
                      Version {d.version} · Effective {d.effectiveDate}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No application legal documents have been published yet.</p>
            )}
          </section>
          <p className="legal-help">
            Looking for a specific policy?{' '}
            <a className="text-link" href="/contact/">
              Contact the studio ↗
            </a>
          </p>
        </Container>
      </div>
    </SiteShell>
  );
}
