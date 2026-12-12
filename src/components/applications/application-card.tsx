import type {ApplicationConfig} from '@/lib/application-schema';
import {statusLabels} from '@/lib/applications';
import {Badge} from '../ui/primitives';
import {ProductArt} from './product-art';
export function ApplicationCard({app}:{app:ApplicationConfig}){return <article className="portfolio-card"><div className="portfolio-copy"><Badge>{statusLabels[app.status]}</Badge><h2>{app.name}</h2><p className="portfolio-tagline">{app.tagline}</p><p>{app.shortDescription}</p><div className="studio-actions">{app.platforms.map(p=><Badge key={p}>{p==='android'?'Android':'iOS'}</Badge>)}<Badge>{app.category}</Badge></div><a className="studio-button" href={'/apps/'+app.slug+'/'}>Explore {app.name}</a></div><ProductArt app={app}/></article>}
