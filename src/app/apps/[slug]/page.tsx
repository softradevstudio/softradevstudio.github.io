import {SiteShell} from '@/components/layout/site-shell';
import {pageMetadata,absoluteUrl} from '@/lib/seo';
import {JsonLd} from '@/components/seo/json-ld';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {applications,getApplication} from '@/lib/applications';
import {getLegalDocuments} from '@/lib/legal';
import {ApplicationLanding} from '@/components/applications/application-landing';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return applications.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const app=getApplication((await params).slug);if(!app)notFound();return pageMetadata('/apps/'+app.slug+'/',app.seo.title,app.seo.description);}
export default async function ApplicationPage({params}:Props){const app=getApplication((await params).slug);if(!app)notFound();return <SiteShell pathname={'/apps/'+app.slug+'/'}><><JsonLd data={{'@context':'https://schema.org','@type':app.status==='published'?'SoftwareApplication':'WebPage',name:app.name,description:app.shortDescription,url:absoluteUrl('/apps/'+app.slug+'/'),...(app.status==='published'?{operatingSystem:app.platforms.map(p=>p==='android'?'Android':'iOS').join(', '),applicationCategory:app.category}:{})}}/><ApplicationLanding app={app} legalRoutes={getLegalDocuments(app.slug).map(d=>d.kind)}/></></SiteShell>;}
