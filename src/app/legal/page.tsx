import {SiteShell} from '@/components/layout/site-shell';
import {staticMetadata} from '@/lib/seo';
import {legalDocuments} from '@/lib/legal';
import {Container} from '@/components/ui/primitives';
export const metadata=staticMetadata('/legal/');
export default function LegalDirectory(){return <SiteShell pathname={'/legal/'}><div className="studio-inner"><Container><section className="inner-hero"><span className="company-kicker">03 / Transparency</span><h1>Legal</h1><p className="inner-lead">Approved application privacy policies and terms of service.</p></section><section className="inner-panel legal-directory"><h2>Application documents</h2>{legalDocuments.length?<ul>{legalDocuments.map(d=><li key={d.href}><a href={d.href}>{d.appName} — {d.title}</a><p className="studio-muted">Version {d.version} · Effective {d.effectiveDate}</p></li>)}</ul>:<p>No application legal documents have been published yet.</p>}</section></Container></div></SiteShell>;}
