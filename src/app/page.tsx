import {JsonLd} from '@/components/seo/json-ld';
import {site} from '@/config/site';
import {company} from '@/config/company';
import {staticMetadata} from '@/lib/seo';
export const metadata=staticMetadata("/");
import {Hero,Products,About,Capabilities,Philosophy,Contact} from '@/components/company/sections';
export default function Home(){return <><JsonLd data={{'@context':'https://schema.org','@type':'Organization',name:company.name,url:site.url,sameAs:[company.github]}}/><JsonLd data={{'@context':'https://schema.org','@type':'WebSite',name:site.name,url:site.url}}/><Hero/><Products/><About/><Capabilities/><Philosophy/><Contact/></>;}
