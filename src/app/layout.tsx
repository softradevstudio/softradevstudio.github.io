import { Inter, Space_Grotesk } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/layout/site-shell';
import './globals.css';
import {site} from '@/config/site';
export const metadata: Metadata = {metadataBase:new URL(site.url),title:site.name,description:site.description,icons:{icon:{url:"/assets/brand/profile.svg",type:"image/svg+xml"},apple:{url:"/apple-icon.png",sizes:"180x180",type:"image/png"}}};
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const init = "try{document.documentElement.dataset.theme=localStorage.getItem('studio-theme')==='light'?'light':'dark'}catch{}";
export default function RootLayout({ children }: { children: ReactNode }) { return <html className={`${inter.variable} ${space.variable}`} lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:init}}/></head><body><SiteShell>{children}</SiteShell></body></html>; }
