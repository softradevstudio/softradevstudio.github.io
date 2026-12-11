import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {applications,getApplication} from '@/lib/applications';
import {getLegalDocuments} from '@/lib/legal';
import {ApplicationLanding} from '@/components/applications/application-landing';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return applications.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const app=getApplication((await params).slug);if(!app)notFound();return app.seo;}
export default async function ApplicationPage({params}:Props){const app=getApplication((await params).slug);if(!app)notFound();return <ApplicationLanding app={app} legalRoutes={getLegalDocuments(app.slug).map(d=>d.kind)}/>;}
