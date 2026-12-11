import type {Metadata} from 'next';
import {site,sitePages} from '@/config/site';
export const absoluteUrl=(path:string)=>new URL(path,site.url).href;
export function pageMetadata(path:string,title:string,description:string):Metadata{return {title,description,alternates:{canonical:absoluteUrl(path)},openGraph:{type:'website',siteName:site.name,title,description,url:absoluteUrl(path),images:[{url:absoluteUrl(site.socialImage),width:1200,height:630,alt:site.name}]},twitter:{card:'summary_large_image',title,description,images:[absoluteUrl(site.socialImage)]}};}
export function staticMetadata(path:typeof sitePages[number]['path']){const p=sitePages.find(p=>p.path===path)!;return pageMetadata(p.path,p.title,p.description);}
