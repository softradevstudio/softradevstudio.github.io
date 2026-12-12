import {SiteShell} from '@/components/layout/site-shell';
import {pageMetadata} from '@/lib/seo';
import {notFound} from 'next/navigation';
import {legalDocuments} from '@/lib/legal';
import {LegalMarkdown} from '@/components/legal/legal-markdown';
import {Container} from '@/components/ui/primitives';
type Props={params:Promise<{slug:string;legalKind:string}>};
export const dynamicParams=false;
// A reserved internal sentinel keeps static export valid when no policies exist.
// It renders only a not-found response, never legal content.
export function generateStaticParams(){return legalDocuments.length?legalDocuments.map(d=>({slug:d.slug,legalKind:d.kind})):[{slug:'legal-unavailable',legalKind:'unavailable'}];}
async function find(params:Props['params']){const p=await params;return legalDocuments.find(d=>d.slug===p.slug&&d.kind===p.legalKind);}
export async function generateMetadata({params}:Props){const d=await find(params);return d?pageMetadata(d.href,d.title+' | '+d.appName,d.title+' for '+d.appName+'.'):{robots:{index:false,follow:false}};}
export default async function LegalPage({params}:Props){const d=await find(params);if(!d)notFound();return <SiteShell pathname={d.href}><Container><article className="legal-reading"><nav aria-label="Breadcrumb"><a href="/legal/">Legal</a> / <a href={'/apps/'+d.slug+'/'}>{d.appName}</a></nav><h1>{d.title}</h1><p>{d.appName}</p><p className="studio-muted">Version {d.version} · Effective <time dateTime={d.effectiveDate}>{d.effectiveDate}</time></p><LegalMarkdown body={d.body}/></article></Container></SiteShell>;}
