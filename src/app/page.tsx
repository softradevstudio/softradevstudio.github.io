import {SiteShell} from '@/components/layout/site-shell';
import {JsonLd} from '@/components/seo/json-ld';
import {site} from '@/config/site';
import {company} from '@/config/company';
import {staticMetadata} from '@/lib/seo';
export const metadata=staticMetadata("/");
import {HomeV2} from '@/components/company/home-v2';
export default function Home(){return <SiteShell pathname={'/'}><><JsonLd data={{'@context':'https://schema.org','@type':'Organization',name:company.name,url:site.url,sameAs:[company.github]}}/><JsonLd data={{'@context':'https://schema.org','@type':'WebSite',name:site.name,url:site.url}}/><HomeV2/></></SiteShell>;}
