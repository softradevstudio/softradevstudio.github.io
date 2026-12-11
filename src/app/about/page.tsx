import type {Metadata} from 'next';
import {About,Capabilities,Philosophy,Contact} from '@/components/company/sections';
export const metadata:Metadata={title:'About | Softra Dev Studio',description:'Learn about our independent mobile software studio, mission and development principles.'};
export default function AboutPage(){return <><div className="studio-container company-page-title"><h1>About the studio</h1></div><About/><Capabilities/><Philosophy/><Contact/></>;}
