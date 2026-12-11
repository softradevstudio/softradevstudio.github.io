'use client';
import {useSyncExternalStore} from 'react';
type Theme='light'|'dark';
const event='studio-theme';
function subscribe(callback:()=>void){const sync=(e:StorageEvent)=>{if(e.key==='studio-theme'||e.key===null){document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark';callback();}};window.addEventListener(event,callback);window.addEventListener('storage',sync);return ()=>{window.removeEventListener(event,callback);window.removeEventListener('storage',sync);};}
function snapshot():Theme{return document.documentElement.dataset.theme==='dark'?'dark':'light';}
function serverSnapshot():Theme{return 'dark';}
export function ThemeSwitch(){const theme=useSyncExternalStore(subscribe,snapshot,serverSnapshot);return <button type="button" className="studio-button secondary" aria-label="Dark mode" aria-pressed={theme==='dark'} onClick={()=>{const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('studio-theme',next);}catch{}window.dispatchEvent(new Event(event));}}>Dark mode</button>;}
