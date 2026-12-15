import { featuredApplications } from '@/lib/applications';
import { ApplicationCard } from '../applications/application-card';
import { Container } from '../ui/primitives';
import { Process, Closing, Flow, Questions, Story } from './sections';

export function Home() {
  return (
    <>
      <section className="stage">
        <Container>
          <div className="opening">
            <div className="opening-copy">
              <span className="eyebrow">
                <i /> Independent software studio
              </span>
              <h1>
                Small tools.
                <br />
                <em>Big relief.</em>
              </h1>
              <p className="lead">
                Softra Dev Studio builds mobile apps for the little tasks that
                can hold up your whole day.
              </p>
              <div className="studio-actions">
                <a className="studio-button" href="/apps/">
                  Explore apps
                </a>
                <a className="studio-button secondary" href="/about/">
                  Our studio
                </a>
              </div>
            </div>
            <Flow />
          </div>
          <div className="stage-line">
            <a href={featuredApplications.length ? '#products' : '#about'}>
              <span aria-hidden="true">↓</span> Scroll to explore
            </a>
            <span aria-hidden="true">01 &nbsp; / &nbsp; Infinite Flow</span>
          </div>
        </Container>
      </section>
      {featuredApplications.length > 0 && (
        <section id="products" className="band">
          <Container>
            <div className="index">
              <h2 className="eyebrow">Featured work</h2>
              <a href="/apps/">All apps ↗</a>
            </div>
            {featuredApplications.map((app) => (
              <ApplicationCard key={app.slug} app={app} featured />
            ))}
          </Container>
        </section>
      )}
      <Story />
      <Process />
      <Questions />
      <Closing />
    </>
  );
}
