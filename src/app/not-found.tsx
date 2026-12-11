import Link from 'next/link';
import {Container} from '@/components/ui/primitives';
export default function NotFound(){return <Container><section className="studio-hero"><p className="studio-muted">404</p><h1>Page not found</h1><p>This page may have moved or is not available yet.</p><div className="studio-actions"><Link prefetch={false} className="studio-button" href="/">Back to home</Link><Link prefetch={false} className="studio-button secondary" href="/apps/">Browse applications</Link></div></section></Container>;}
