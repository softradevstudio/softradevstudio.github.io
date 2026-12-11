import type { ReactNode, CSSProperties } from 'react';
export function Container({children}:{children:ReactNode}) {return <div className="studio-container">{children}</div>;}
export function Card({children}:{children:ReactNode}) {return <div className="studio-card">{children}</div>;}
export function Badge({children}:{children:ReactNode}) {return <span className="studio-badge">{children}</span>;}
export function ActionLink({children,href,secondary=false}:{children:ReactNode;href:string;secondary?:boolean}) {return <a className={secondary?'studio-button secondary':'studio-button'} href={href}>{children}</a>;}
export function ProductTheme({children,accent,onAccent}:{children:ReactNode;accent:string;onAccent:string}) {return <div style={{'--studio-accent':accent,'--studio-on-accent':onAccent} as CSSProperties}>{children}</div>;}
