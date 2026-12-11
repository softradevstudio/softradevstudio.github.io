import {join} from 'node:path';
import {applications} from './applications';
import {legalKinds,legalTitles,loadLegalDocument} from './legal-document';
export const legalDocuments=applications.flatMap(app=>legalKinds.flatMap(kind=>{
 const reference=kind==='privacy-policy'?app.legal.privacyPolicy:app.legal.termsOfService;
 if(!reference?.approved)return [];
 const document=loadLegalDocument(join(process.cwd(),'src/content/apps',app.slug,'legal'),reference);
 return document?[{...document,kind,slug:app.slug,appName:app.name,title:legalTitles[kind],href:'/apps/'+app.slug+'/'+kind+'/'}]:[];
}));
export const getLegalDocuments=(slug:string)=>legalDocuments.filter(d=>d.slug===slug);
