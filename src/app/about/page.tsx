import {staticMetadata} from '@/lib/seo';
export const metadata=staticMetadata("/about/");
import {About,Capabilities,Philosophy,Contact} from '@/components/company/sections';
export default function AboutPage(){return <><div className="studio-container company-page-title"><h1>About the studio</h1></div><About/><Capabilities/><Philosophy/><Contact/></>;}
