'use client';
import {usePathname} from 'next/navigation';
const links=[{href:'/',label:'Home'},{href:'/apps/',label:'Apps'},{href:'/about/',label:'About'},{href:'/contact/',label:'Contact'},{href:'/legal/',label:'Legal'}];
export function NavigationLinks(){const pathname=usePathname();const current=(pathname||'').replace(/\/$/,'')||'/';return <>{links.map(x=>{const target=x.href.replace(/\/$/,'')||'/';const exact=current===target;const active=exact||(target!=='/'&&current.startsWith(target+'/'));return <a key={x.href} href={x.href} aria-current={exact?'page':active?'location':undefined}>{x.label}</a>})}</>}
