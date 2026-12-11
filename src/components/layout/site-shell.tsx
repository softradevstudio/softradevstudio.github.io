import Link from 'next/link';
import type {ReactNode} from 'react';
import {Brand} from './brand';
import {ThemeSwitch} from './theme-switch';
import {Container} from '../ui/primitives';
import {company} from '@/config/company';
const links=[{href:'/',label:'Home'},{href:'/apps/',label:'Apps'},{href:'/about/',label:'About'},{href:'/contact/',label:'Contact'},{href:'/legal/',label:'Legal'}];
export function SiteShell({children}:{children:ReactNode}){return <><a className="studio-skip" href="#main">Skip to content</a><header className="studio-header"><Container><div className="studio-nav"><Brand/><nav className="company-desktop-nav" aria-label="Main navigation">{links.map(x=><Link prefetch={false} key={x.href} href={x.href}>{x.label}</Link>)}</nav><div className="company-nav-actions"><ThemeSwitch/><details className="company-mobile-menu"><summary>Menu</summary><nav aria-label="Mobile navigation">{links.map(x=><Link prefetch={false} key={x.href} href={x.href}>{x.label}</Link>)}</nav></details></div></div></Container></header><main id="main" tabIndex={-1}>{children}</main><footer className="studio-footer"><Container><div className="company-footer-grid"><div><Brand/><p className="studio-muted">Everyday tools. Thoughtfully built.</p></div><nav aria-label="Footer navigation">{links.map(x=><Link prefetch={false} key={x.href} href={x.href}>{x.label}</Link>)}</nav><div><a href={'mailto:'+company.support}>Email support</a><br/><a href={company.github}>GitHub</a></div></div><small className="studio-muted">© 2026 Softra Dev Studio</small></Container></footer></>;}
