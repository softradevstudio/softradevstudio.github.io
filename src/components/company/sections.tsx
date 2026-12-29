import { Container } from '../ui/primitives';
import { company } from '@/config/company';
import { applications } from '@/lib/applications';
import { Explorer } from './explorer';
import Image from 'next/image';

export function Flow() {
  return (
    <div className="flow" aria-hidden="true">
      <Image
        src="/assets/flow.webp"
        alt=""
        width={1254}
        height={1254}
        loading="eager"
      />
    </div>
  );
}

export function Story() {
  return (
    <section className="band tint" id="about">
      <Container>
        <div className="editorial">
          <div>
            <span className="eyebrow">Inside Softra</span>
            <div className="echo" aria-hidden="true">
              {Array.from({ length: 11 }, (_, i) => (
                <i key={i} style={{ transform: 'rotate(' + i * 8 + 'deg)' }} />
              ))}
            </div>
          </div>
          <div>
            <h2>Why should a photo hold up an entire application?</h2>
            <p className="lead">
              You’ve filled in every field. Then the form rejects your photo
              because the file is too large. Suddenly you’re switching between
              tools and guessing how much to shrink it.
            </p>
            <p>
              That last step is where we start. We build our own mobile
              utilities around specific moments of friction, with the aim of
              making everyday tasks easier for people around the world.
            </p>
            <a className="text-link" href="/about/">
              Meet the studio ↗
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Process() {
  return (
    <section className="band">
      <Container>
        <div className="editorial">
          <div>
            <span className="eyebrow">Design & engineering</span>
            <h2>How we build.</h2>
          </div>
          <ol className="steps">
            {[
              [
                'Find the constraint',
                'A file limit, a tiny screen, a slow connection. We start with the detail that makes a simple job difficult.',
              ],
              [
                'Design the decision',
                'We ask what someone needs to know before they act. A clear label or an honest explanation of a limit often helps more than another setting.',
              ],
              [
                'Check the result',
                'For PixelPrep, this means reading the finished file to check its size and dimensions. For this site, it means testing each layout with a keyboard and across browsers.',
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Explorer />
      </Container>
    </section>
  );
}

export function FAQ({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="answers">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
export function Questions() {
  return (
    <section className="band tint">
      <Container>
        <div className="editorial">
          <div>
            <span className="eyebrow">Studio FAQ</span>
            <h2>Good questions.</h2>
          </div>
          <FAQ
            items={[
              {
                question: 'What does Softra Dev Studio make?',
                answer:
                  'We’re an independent software studio developing our own mobile utilities. PixelPrep prepares images for upload forms. PDFPrep scans, edits and protects PDFs.',
              },
              {
                question: 'Where can I download an app?',
                answer:
                  'Each app page lists its platforms and release status. Store links appear there when an app is published.',
              },
              {
                question: 'Which platforms are you building for?',
                answer:
                  'PixelPrep and PDFPrep are in development for Android. We have no iOS release to announce.',
              },
              {
                question: 'Where can I find privacy information?',
                answer:
                  'Visit Legal for published privacy policies and terms, organized by app. You can also email the studio with questions about a particular product.',
              },
              {
                question: 'How do I send feedback?',
                answer:
                  'Write to ' +
                  company.support +
                  ' with the app name and what you were trying to do. Please leave out personal documents and private images.',
              },
            ]}
          />
        </div>
      </Container>
    </section>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <Container>
        <div>
          <span className="eyebrow">Get in touch</span>
          <h2>What slows you down?</h2>
          <p>Tell us about a task that takes too many steps.</p>
          <a className="studio-button" href="/contact/">
            Contact the studio
          </a>
        </div>
      </Container>
    </section>
  );
}
export function Directory() {
  return (
    <nav aria-label="Application directory">
      <span className="eyebrow">Applications</span>
      {applications.map((a) => (
        <a key={a.slug} href={'/apps/' + a.slug + '/'}>
          {a.name}
        </a>
      ))}
    </nav>
  );
}

export function LineStudy({ shape }: { shape: 'mail' | 'paper' | 'apps' }) {
  const path = {
    mail: 'M52 74H258V210H52ZM52 74L155 150 258 74M52 210L124 128M258 210L186 128',
    paper:
      'M89 40H192L228 76V232H89ZM192 40V76H228M111 109H202M111 141H202M111 173H179',
    apps: 'M80 64Q60 64 60 84V155Q60 175 80 175H200Q220 175 220 155V84Q220 64 200 64ZM90 100H165M90 123H125',
  }[shape];
  return (
    <svg
      className="line-study"
      aria-hidden="true"
      viewBox="0 0 360 280"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={path}
          opacity={0.15 + i * 0.09}
          transform={'translate(' + (10 - i) * 6 + ' ' + (10 - i) * 3 + ')'}
        />
      ))}
    </svg>
  );
}
