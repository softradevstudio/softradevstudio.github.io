import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/layout/site-shell';
import './globals.css';
export const metadata: Metadata = { title: 'Softra Dev Studio', description: 'Independent mobile application development.' };
const init = "try{if(localStorage.getItem('studio-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}";
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:init}}/></head><body><SiteShell>{children}</SiteShell></body></html>; }
