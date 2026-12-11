import {readFileSync,realpathSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {z} from 'zod';
export const legalKinds=['privacy-policy','terms-of-service'] as const;
export type LegalKind=typeof legalKinds[number];
export const legalTitles={'privacy-policy':'Privacy policy','terms-of-service':'Terms of service'} as const;
const metadata=z.object({version:z.string().regex(/^\d+\.\d+\.\d+$/),effectiveDate:z.iso.date()}).strict();
export function loadLegalDocument(root:string,reference:{approved:boolean;file:string}){
 if(!reference.approved)return undefined;
 if(!/^[a-zA-Z0-9_-]+\.md$/.test(reference.file))throw Error('Invalid legal filename');
 const base=realpathSync(root),path=realpathSync(join(base,reference.file));
 if(dirname(path)!==base)throw Error('Legal file escapes application directory');
 const source=readFileSync(path,'utf8').replace(/\r\n/g,'\n');
 const match=/^---\nversion: ([^\n]+)\neffectiveDate: ([^\n]+)\n---\n([\s\S]+)$/.exec(source);
 if(!match||!match[3].trim())throw Error('Missing legal metadata or content: '+reference.file);
 const meta=metadata.parse({version:match[1],effectiveDate:match[2]});
 if(meta.effectiveDate>new Date().toISOString().slice(0,10))throw Error('Legal effective date is in the future');
 return {...meta,body:match[3].trim()};
}
