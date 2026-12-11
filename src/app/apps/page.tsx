import {staticMetadata} from '@/lib/seo';
export const metadata=staticMetadata("/apps/");
import {Products} from '@/components/company/sections';
export default function AppsPage(){return <><div className="studio-container company-page-title"><h1>Our applications</h1></div><Products all/></>;}
