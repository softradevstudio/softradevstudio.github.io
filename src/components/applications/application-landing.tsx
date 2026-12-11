import Link from 'next/link';
import Image from 'next/image';
import type {ApplicationConfig} from '@/lib/application-schema';
import {statusLabels} from '@/lib/applications';
import {Badge,Container,Card,ProductTheme} from '../ui/primitives';
export function ApplicationLanding({app,legalRoutes=[]}:{app:ApplicationConfig;legalRoutes?:('privacy-policy'|'terms-of-service')[]}){
 const stores=app.status==='published'?[{name:'Google Play',url:app.stores.googlePlay},{name:'App Store',url:app.stores.appStore}].filter(s=>s.url):[];
 return <ProductTheme accent={app.branding.accent} onAccent={app.branding.onAccent}><div className="app-landing">
 <Container><nav aria-label="Breadcrumb" className="app-breadcrumb"><Link href="/apps/">Applications</Link><span aria-hidden="true"> / </span><span aria-current="page">{app.name}</span></nav>
 <section className="app-hero"><div className="app-hero-copy"><Badge>{statusLabels[app.status]}</Badge><h1>{app.name}</h1><p className="app-tagline">{app.tagline}</p><p className="studio-muted">{app.shortDescription}</p><div className="studio-actions">{stores.map(s=><a key={s.name} className="app-store-button" href={s.url}>Get on {s.name}</a>)}<a className="studio-button secondary" href={'mailto:'+app.support}>Contact support</a></div></div>
 <div className="app-identity">{app.branding.logo||app.branding.icon?<Image src={(app.branding.logo||app.branding.icon)!} alt={app.name+' branding'} width={240} height={240} className="app-brand-image"/>:<div className="app-monogram" aria-hidden="true">{app.name.slice(0,1)}</div>}<span className="app-identity-name">{app.name}</span><span className="studio-muted">{app.category}</span><div className="studio-actions">{app.platforms.map(p=><Badge key={p}>{p==='android'?'Android':'iOS'}</Badge>)}</div></div></section></Container>
 <section className="company-section"><Container><div className="company-heading"><h2>About {app.name}</h2><p>{app.description}</p></div></Container></section>
 {app.screenshots.length>0&&<section className="company-section" aria-labelledby="app-screenshots"><Container><h2 id="app-screenshots">Screenshots</h2><p>Scroll to explore the gallery.</p><div className="app-gallery" tabIndex={0} role="region" aria-label="Application screenshot gallery">{app.screenshots.map((s,i)=><figure key={s.src+i}><Image src={s.src} alt={s.alt} width={360} height={720} className="app-screenshot"/><figcaption>{s.alt}</figcaption></figure>)}</div></Container></section>}
 {app.features.length>0&&<section className="company-section"><Container><h2>Features</h2><div className="company-three">{app.features.map((f,i)=><Card key={i}><h3>{f.title}</h3><p>{f.description}</p></Card>)}</div></Container></section>}
 {app.useCases.length>0&&<section className="company-section"><Container><h2>Use cases</h2><ul className="app-use-cases">{app.useCases.map((u,i)=><li key={i}>{u}</li>)}</ul></Container></section>}
 {app.faq.length>0&&<section className="company-section"><Container><h2>Frequently asked questions</h2><div className="app-faq">{app.faq.map((f,i)=><details key={i}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></Container></section>}
 <section className="company-section"><Container><div className="company-contact"><h2>Support for {app.name}</h2><p>Questions or feedback? Contact our support team.</p><a className="studio-button secondary" href={'mailto:'+app.support}>Email support</a><p className="company-email">{app.support}</p>{legalRoutes.length>0&&<nav aria-label="Application legal documents" className="studio-actions">{legalRoutes.map(route=><Link key={route} href={'/apps/'+app.slug+'/'+route+'/'}>{route==='privacy-policy'?'Privacy policy':'Terms of service'}</Link>)}</nav>}</div></Container></section>
 </div></ProductTheme>;
}
