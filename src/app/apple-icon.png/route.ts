import {ImageResponse} from 'next/og';
import {createElement as h} from 'react';
export const dynamic='force-static';
export function GET(){return new ImageResponse(h('div',{style:{display:'flex',width:'100%',height:'100%',background:'#070a12',alignItems:'center',justifyContent:'center'}},h('svg',{width:160,height:160,viewBox:'0 0 100 100'},h('defs',null,h('linearGradient',{id:'flow',x1:'0%',y1:'0%',x2:'100%',y2:'100%'},h('stop',{offset:'0%',stopColor:'#22d3ee'}),h('stop',{offset:'50%',stopColor:'#5268ff'}),h('stop',{offset:'100%',stopColor:'#8b5cf6'}))),h('path',{d:'M76 22H39C12 22 12 49 39 49H61C88 49 88 78 61 78H24',fill:'none',stroke:'url(#flow)',strokeWidth:17,strokeLinecap:'round'}))),{width:180,height:180});}
