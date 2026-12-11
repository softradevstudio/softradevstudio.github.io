import {SiteShell} from '@/components/layout/site-shell';
import {staticMetadata} from '@/lib/seo';
import {applications} from '@/lib/applications';
import {ApplicationCard} from '@/components/applications/application-card';
import {Container} from '@/components/ui/primitives';
export const metadata=staticMetadata('/apps/');
export default function AppsPage(){return <SiteShell pathname={'/apps/'}><div className="portfolio"><Container><section className="portfolio-intro"><span className="company-kicker">01 / The collection</span><h1>Our applications</h1><p>Everyday tools. Thoughtfully built. Explore the mobile applications we are creating.</p></section><section className="portfolio-list" aria-label="Application collection">{applications.length?applications.map(app=><ApplicationCard key={app.slug} app={app}/>):<p>Our collection is taking shape.</p>}</section><div className="portfolio-note"><span className="company-kicker">Built with intention</span><h2>One useful idea at a time.</h2><p>Discover our approach to independent mobile application development.</p><a className="studio-button secondary" href="/about/">Meet the studio</a></div></Container></div></SiteShell>;}
