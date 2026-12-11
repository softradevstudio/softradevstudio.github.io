import {ImageResponse} from 'next/og';
export const dynamic='force-static';
export function GET(){return new ImageResponse(<div style={{display:'flex',width:'100%',height:'100%',background:'#101828',color:'#fff',flexDirection:'column',justifyContent:'center',padding:80}}><div style={{display:'flex',fontSize:32,color:'#a5b4fc'}}>Softra Dev Studio</div><div style={{display:'flex',fontSize:76,marginTop:32}}>Everyday tools.</div><div style={{display:'flex',fontSize:76}}>Thoughtfully built.</div></div>,{width:1200,height:630});}
