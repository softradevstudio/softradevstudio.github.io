import type {Metadata} from 'next';
import {Contact} from '@/components/company/sections';
export const metadata:Metadata={title:'Contact | Softra Dev Studio',description:'Contact Softra Dev Studio for feedback and support.'};
export default function ContactPage(){return <><div className="studio-container company-page-title"><h1>Contact us</h1></div><Contact/></>;}
