'use client';
import {useSyncExternalStore} from 'react';
type Theme='light'|'dark';
const event='studio-theme';
function subscribe(callback:()=>void){const sync=(e:StorageEvent)=>{if(e.key==='studio-theme'||e.key===null){document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark';callback();}};window.addEventListener(event,callback);window.addEventListener('storage',sync);return ()=>{window.removeEventListener(event,callback);window.removeEventListener('storage',sync);};}
function snapshot():Theme{return document.documentElement.dataset.theme==='dark'?'dark':'light';}
function serverSnapshot():Theme{return 'dark';}
export function ThemeSwitch(){const theme=useSyncExternalStore(subscribe,snapshot,serverSnapshot);return <button type="button" className="studio-button secondary" aria-label="Dark mode" aria-pressed={theme==='dark'} onClick={()=>{const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('studio-theme',next);}catch{}window.dispatchEvent(new Event(event));}}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{theme==='dark'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>:<path d="M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11Z"/>}</svg><span className="theme-label">Dark mode</span></button>;}
