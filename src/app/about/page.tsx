import { SiteShell } from '@/components/layout/site-shell';
import { staticMetadata } from '@/lib/seo';
import { Process, Closing, Flow } from '@/components/company/sections';
import { Container } from '@/components/ui/primitives';
import { company } from '@/config/company';
export const metadata = staticMetadata('/about/');
export default function AboutPage() {
  return (
    <SiteShell pathname="/about/">
      <Container>
        <section className="inner-hero split">
          <div>
            <span className="eyebrow">About the studio</span>
            <h1>We build for the small moments.</h1>
            <p className="lead">
              Softra Dev Studio is an independent software studio. We design and
              develop our own mobile apps, starting with PixelPrep and PDFPrep for
              Android.
            </p>
          </div>
          <Flow />
        </section>
        <section className="product-row">
          <h2>Our mission</h2>
          <p className="lead">{company.mission}</p>
        </section>
        <section className="product-row">
          <h2>Our vision</h2>
          <p className="lead">{company.vision}</p>
        </section>
      </Container>
      <Process />
      <Closing />
    </SiteShell>
  );
}
