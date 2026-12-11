import type {ReactNode} from 'react';
// Deliberately restricted Markdown: headings, paragraphs, lists, bold and links.
// React escapes raw HTML; only HTTPS and mailto links are enabled.
function inline(value:string):ReactNode[]{return value.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part,i)=>{
 if(part.startsWith('**')&&part.endsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
 const link=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
 if(link&&/^(https:\/\/|mailto:)/i.test(link[2]))return <a key={i} href={link[2]}>{link[1]}</a>;
 return part;
});}
export function LegalMarkdown({body}:{body:string}){return <>{body.split(/\n\s*\n/).map((block,i)=>{
 const lines=block.split('\n');
 if(lines.length===1&&/^#{1,6} /.test(block)){const level=block.match(/^#+/)![0].length;const title=inline(block.replace(/^#+ /,''));return level<=2?<h2 key={i}>{title}</h2>:<h3 key={i}>{title}</h3>;}
 if(lines.every(l=>/^[-*] /.test(l)))return <ul key={i}>{lines.map((l,j)=><li key={j}>{inline(l.slice(2))}</li>)}</ul>;
 if(lines.every(l=>/^\d+\. /.test(l)))return <ol key={i}>{lines.map((l,j)=><li key={j}>{inline(l.replace(/^\d+\. /,''))}</li>)}</ol>;
 return <p key={i}>{inline(lines.join(' '))}</p>;
})}</>;}
