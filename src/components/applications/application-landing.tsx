import { sections, type ApplicationConfig } from '@/lib/application-schema';
import { ProductArt, palette } from './product-art';
import { Gallery, Features, FrameStudy } from './showcase';
import { statusLabels } from '@/lib/applications';
import { Badge, Container } from '../ui/primitives';
import { FAQ } from '../company/sections';
import Image from 'next/image';
export function ApplicationLanding({
  app,
  legalRoutes = [],
}: {
  app: ApplicationConfig;
  legalRoutes?: ('privacy-policy' | 'terms-of-service')[];
}) {
  const stores =
    app.status === 'published'
      ? [
          { name: 'Google Play', url: app.stores.googlePlay },
          { name: 'App Store', url: app.stores.appStore },
        ].filter((s) => s.url)
      : [];
  const style = app.presentation;
  const mark = app.branding.logo || app.branding.icon;
  const order = new Set([...(style?.order ?? []), ...sections]);
  const blocks = {
    features: app.features.length > 0 && (
      <>
        <div>
          <h2>Features</h2>
          {style?.artwork === 'landscape' && <FrameStudy />}
        </div>
        <Features items={app.features} />
      </>
    ),
    workflow: !!app.workflow?.length && (
      <>
        <h2>How it works</h2>
        <ol className="sequence">
          {app.workflow.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </>
    ),
    screenshots: app.screenshots.length > 0 && (
      <>
        <h2>Screenshots</h2>
        <div>
          <Gallery shots={app.screenshots} variant={style?.gallery} />
        </div>
      </>
    ),
    useCases: app.useCases.length > 0 && (
      <>
        <h2>Use cases</h2>
        <ul className="sequence">
          {app.useCases.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </>
    ),
    privacy: app.privacy && (
      <>
        <h2>Privacy</h2>
        <p className="lead">{app.privacy}</p>
      </>
    ),
    faq: app.faq.length > 0 && (
      <>
        <h2>Frequently asked questions</h2>
        <div className="app-faq">
          <FAQ items={app.faq} />
        </div>
      </>
    ),
  };
  return (
    <div className="app-landing" data-type={style?.type} style={palette(app)}>
      <div className="product-banner" data-backdrop={style?.backdrop}>
        <Container>
          <nav aria-label="Breadcrumb" className="app-breadcrumb">
            <a href="/apps/">Applications</a> /{' '}
            <span aria-current="page">{app.name}</span>
          </nav>
          <section className="app-hero" data-layout={style?.hero}>
            <div className="app-hero-copy">
              {mark && (
                <Image
                  src={mark}
                  alt=""
                  className="app-mark"
                  width={78}
                  height={78}
                />
              )}
              <Badge>{statusLabels[app.status]}</Badge>
              <h1>{app.name}</h1>
              <p className="app-tagline">{app.tagline}</p>
              <p>{app.shortDescription}</p>
              <div className="studio-actions">
                {stores.map((s) => (
                  <a
                    key={s.name}
                    className="studio-button app-store-button"
                    href={s.url}
                  >
                    Get on {s.name}
                  </a>
                ))}
                <a
                  className="studio-button"
                  href={app.features.length ? '#features' : '#overview'}
                >
                  {style?.action ?? 'Learn more'}
                </a>
              </div>
            </div>
            <ProductArt app={app} />
          </section>
        </Container>
      </div>
      <Container>
        <section className="product-row" id="overview">
          <div>
            <h2>About {app.name}</h2>
            <p>{app.description}</p>
          </div>
          <dl className="product-facts">
            <div>
              <dt>Category</dt>
              <dd>{app.category}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>
                {app.platforms
                  .map((p) => (p === 'android' ? 'Android' : 'iOS'))
                  .join(', ')}
              </dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{statusLabels[app.status]}</dd>
            </div>
          </dl>
        </section>
        {[...order].map((key) =>
          blocks[key] ? (
            <section key={key} id={key} className="product-row">
              {blocks[key]}
            </section>
          ) : null,
        )}
        <section className="product-row">
          <h2>Support for {app.name}</h2>
          <div>
            <p>Questions or feedback? Write to {app.support}.</p>
            <a
              className="studio-button secondary"
              href={'mailto:' + app.support}
            >
              Email support
            </a>
            {legalRoutes.length > 0 && (
              <nav
                aria-label="Application legal documents"
                className="studio-actions"
              >
                {legalRoutes
                  .filter((route) =>
                    route === 'privacy-policy'
                      ? app.legal.privacyPolicy?.approved
                      : app.legal.termsOfService?.approved,
                  )
                  .map((route) => (
                    <a
                      key={route}
                      href={'/apps/' + app.slug + '/' + route + '/'}
                    >
                      {route === 'privacy-policy'
                        ? 'Privacy policy'
                        : 'Terms of service'}
                    </a>
                  ))}
              </nav>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
}
