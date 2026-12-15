import type { ApplicationConfig } from '@/lib/application-schema';
import { CropStudy } from './showcase';
import Image from 'next/image';
import type { CSSProperties } from 'react';
export function palette(app: ApplicationConfig) {
  return {
    '--product': app.branding.accent,
    '--highlight': app.branding.secondary ?? app.branding.accent,
    '--on-product': app.branding.onAccent,
  } as CSSProperties;
}
export function ProductArt({ app }: { app: ApplicationConfig }) {
  const shot = app.screenshots[0];
  const mark = app.branding.icon || app.branding.logo;
  if (shot)
    return (
      <div className="device">
        <Image width={360} height={720} src={shot.src} alt={shot.alt} />
      </div>
    );
  if (app.presentation?.artwork === 'landscape') return <CropStudy />;
  return (
    <div className="monogram">
      {mark ? (
        <Image src={mark} width={200} height={200} alt={app.name} />
      ) : (
        app.name[0]
      )}
    </div>
  );
}
