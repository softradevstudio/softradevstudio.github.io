import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {applications,getApplication,statusLabels} from '@/lib/applications';
import {Badge,Container} from '@/components/ui/primitives';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return applications.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const app=getApplication((await params).slug);if(!app)notFound();return app.seo;}
export default async function ApplicationPage({params}:Props){const app=getApplication((await params).slug);if(!app)notFound();return <Container><section className="studio-hero"><Badge>{statusLabels[app.status]}</Badge><h1>{app.name}</h1><p>{app.tagline}</p><p>{app.description}</p><a className="studio-button secondary" href={'mailto:'+app.support}>Contact support</a></section></Container>;}
