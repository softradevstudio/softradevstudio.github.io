import type {Metadata} from 'next';
import {Products} from '@/components/company/sections';
export const metadata:Metadata={title:'Applications | Softra Dev Studio',description:'Discover mobile applications in development at Softra Dev Studio.'};
export default function AppsPage(){return <><div className="studio-container company-page-title"><h1>Our applications</h1></div><Products all/></>;}
