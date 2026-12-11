import { Inter, Manrope } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/layout/site-shell';
import './globals.css';
import {site} from '@/config/site';
export const metadata: Metadata = {metadataBase:new URL(site.url),title:site.name,description:site.description};
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'optional' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'optional' });
const init = "try{if(localStorage.getItem('studio-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}";
export default function RootLayout({ children }: { children: ReactNode }) { return <html className={`${inter.variable} ${manrope.variable}`} lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:init}}/></head><body><SiteShell>{children}</SiteShell></body></html>; }
