import type {MetadataRoute} from 'next';
import {sitePages} from '@/config/site';
import {absoluteUrl} from '@/lib/seo';
import {applications} from '@/lib/applications';
import {legalDocuments} from '@/lib/legal';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return [...sitePages.map(p=>({url:absoluteUrl(p.path)})),...applications.map(a=>({url:absoluteUrl('/apps/'+a.slug+'/')})),...legalDocuments.map(d=>({url:absoluteUrl(d.href)}))];}
