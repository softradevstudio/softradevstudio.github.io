import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {loadLegalDocument} from '../src/lib/legal-document.ts';
const root=mkdtempSync(join(tmpdir(),'legal-test-'));
try{
 const ref={approved:true,file:'test.md'};
 assert.equal(loadLegalDocument(root,{...ref,approved:false}),undefined);
 assert.throws(()=>loadLegalDocument(root,ref));
 assert.throws(()=>loadLegalDocument(root,{...ref,file:'../test.md'}));
 for(const content of ['','---\nversion: bad\neffectiveDate: 2020-01-01\n---\nTest','---\nversion: 1.0.0\neffectiveDate: 2020-02-30\n---\nTest','---\nversion: 1.0.0\neffectiveDate: 2999-01-01\n---\nTest','---\nversion: 1.0.0\neffectiveDate: 2020-01-01\n---\n ']){writeFileSync(join(root,'test.md'),content);assert.throws(()=>loadLegalDocument(root,ref));}
 writeFileSync(join(root,'test.md'),'---\nversion: 1.0.0\neffectiveDate: 2020-01-01\n---\nTest only');
 assert.equal(loadLegalDocument(root,ref).body,'Test only');
 console.log('PASS legal approval, filename, missing file, metadata, date, content');
}finally{rmSync(root,{recursive:true,force:true});}
