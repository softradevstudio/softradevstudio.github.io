import type { ApplicationConfig } from '@/lib/application-schema';
import { statusLabels } from '@/lib/applications';
import { Badge } from '../ui/primitives';
import { ProductArt, palette } from './product-art';
export function ApplicationCard({
  app,
  featured = false,
}: {
  app: ApplicationConfig;
  featured?: boolean;
}) {
  const Heading = featured ? 'h3' : 'h2';
  return (
    <article className="portfolio-card" style={palette(app)}>
      <div>
        <Badge>{statusLabels[app.status]}</Badge>
        <Heading>{app.name}</Heading>
        <p>{app.shortDescription}</p>
        <a className="studio-button" href={'/apps/' + app.slug + '/'}>
          Explore {app.name}
        </a>
      </div>
      <ProductArt app={app} />
    </article>
  );
}
