import {ImageResponse} from 'next/og';
import {createElement as h} from 'react';
export const dynamic='force-static';
export function GET(){return new ImageResponse(h('div',{style:{display:'flex',width:'100%',height:'100%',background:'#101828',color:'#fff',flexDirection:'column',justifyContent:'center',padding:80}},h('div',{style:{display:'flex',fontSize:32,color:'#a5b4fc'}},'Softra Dev Studio'),h('div',{style:{display:'flex',fontSize:76,marginTop:32}},'Everyday tools.'),h('div',{style:{display:'flex',fontSize:76}},'Thoughtfully built.')),{width:1200,height:630});}
