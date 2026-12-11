import {ImageResponse} from 'next/og';
import {createElement as h} from 'react';
export const dynamic='force-static';
export function GET(){return new ImageResponse(h('div',{style:{display:'flex',width:'100%',height:'100%',background:'#070a12',alignItems:'center',justifyContent:'center'}},h('svg',{width:160,height:160,viewBox:'0 0 100 100'},h('path',{d:'M76 23C48 13 15 30 23 45L40 57C27 40 53 34 76 39Z',fill:'#22d3ee'}),h('path',{d:'M23 45C34 54 59 57 67 68L80 55C68 44 42 40 32 33Z',fill:'#5268ff'}),h('path',{d:'M24 77C52 87 85 70 77 55L60 43C73 60 47 66 24 61Z',fill:'#8b5cf6'}))),{width:180,height:180});}
