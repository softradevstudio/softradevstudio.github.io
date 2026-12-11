import 'server-only';
import {entries} from '@/content/apps/registry.generated';
import {applicationSchema} from './application-schema';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
export const applications=entries.map(({directory,config})=>{
 const app=applicationSchema.parse(config);
 if(app.slug!==directory)throw Error('Application slug must match directory: '+directory);
 for(const asset of [app.branding.icon,app.branding.logo,...app.screenshots.map(s=>s.src)])if(asset&&(!asset.startsWith('/assets/apps/'+app.slug+'/')||!existsSync(join(process.cwd(),'public',asset))))throw Error('Missing or invalid asset: '+asset);
 return app;
});
if(new Set(applications.map(a=>a.slug)).size!==applications.length)throw Error('Duplicate application slug');
export const featuredApplications=applications.filter(a=>a.featured);
export const getApplication=(slug:string)=>applications.find(a=>a.slug===slug);
export const statusLabels={'in-development':'In development','coming-soon':'Coming soon',published:'Published'} as const;
