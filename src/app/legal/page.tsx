import {staticMetadata} from '@/lib/seo';
export const metadata=staticMetadata("/legal/");
import Link from 'next/link';
import {legalDocuments} from '@/lib/legal';
import {Container} from '@/components/ui/primitives';
export default function LegalDirectory(){return <Container><section className="legal-reading"><h1>Legal</h1><p>Approved application privacy policies and terms of service.</p>{legalDocuments.length?<ul>{legalDocuments.map(d=><li key={d.href}><Link prefetch={false} href={d.href}>{d.appName} — {d.title}</Link><p className="studio-muted">Version {d.version} · Effective {d.effectiveDate}</p></li>)}</ul>:<p>No application legal documents have been published yet.</p>}</section></Container>;}
