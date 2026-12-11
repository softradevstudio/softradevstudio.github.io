import type {ReactNode} from 'react';
import {Brand} from './brand';
import {ThemeSwitch} from './theme-switch';
import {Container} from '../ui/primitives';
export function SiteShell({children}:{children:ReactNode}){return <><a className="studio-skip" href="#main">Skip to content</a><header className="studio-header"><Container><div className="studio-nav"><Brand/><nav aria-label="Main navigation"><a href="/#components">Design preview</a><a href="mailto:softradevstudio.support@gmail.com">Support</a></nav><ThemeSwitch/></div></Container></header><main id="main">{children}</main><footer className="studio-footer"><Container><div className="studio-nav"><Brand/><a href="mailto:softradevstudio.support@gmail.com">Contact support</a><small>© 2026 Softra Dev Studio</small></div></Container></footer></>;}
