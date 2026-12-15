'use client';
import { useState } from 'react';
const stacks = [
  {
    title: 'Mobile',
    nodes: ['TypeScript', 'React Native', 'Expo'],
    copy: 'PixelPrep uses React Native for the interface and Expo to connect it to Android. TypeScript describes the image requirements passed to the engine.',
  },
  {
    title: 'Web',
    nodes: ['Zod', 'Next.js', 'GitHub Pages'],
    copy: 'Zod checks our app data before Next.js renders the React pages. GitHub Pages serves the finished files.',
  },
];
export function Explorer() {
  const [active, set] = useState(0);
  return (
    <div className="stack">
      <div>
        <h3>Under the hood</h3>
        <div className="switch">
          {stacks.map((s, i) => (
            <button
              key={s.title}
              aria-pressed={active === i}
              onClick={() => set(i)}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <ol key={active}>
          {stacks[active].nodes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
        <p>{stacks[active].copy}</p>
      </div>
    </div>
  );
}
