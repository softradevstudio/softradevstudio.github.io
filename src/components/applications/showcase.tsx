'use client';
import type { ApplicationConfig } from '@/lib/application-schema';
import { useState, useRef, useId } from 'react';
import Image from 'next/image';
export function CropStudy() {
  const [square, set] = useState(false);
  const id = useId();
  return (
    <figure className="study">
      <div className="print">
        <svg viewBox="0 0 400 300" aria-hidden="true">
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="#4c8edd" />
              <stop offset=".58" stopColor="#a6ecff" />
              <stop offset=".92" stopColor="#ffb896" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill={'url(#' + id + ')'} />
          <circle cx="244" cy="107" r="48" fill="#ffefbc" />
          <path
            fill="#669fb6"
            d="M0 140L88 80 173 161 272 121 348 73 400 129V300H0"
          />
          <path
            fill="#24618e"
            d="M0 216L85 151 146 75 210 154 262 193 338 145 400 173V300H0"
          />
          <path
            fill="#ccf6ff"
            d="M85 151L146 75 210 154 147 110 159 143 129 121Z"
          />
          <path
            fill="#134567"
            d="M0 155L60 195 119 213 204 230H0M400 144L294 195 168 230H400"
          />
          <path fill="#79cedc" d="M0 225H400V300H0" />
          <path
            fill="#bde9ed"
            d="M240 225L134 300H304L258 275 292 265 220 260 277 240Z"
          />
          <path
            fill="#0b263f"
            d="M0 221L127 255 235 300H0M400 243L277 290 212 300H400"
          />
        </svg>
        <div className={square ? 'crop square' : 'crop'} />
      </div>
      <figcaption>
        Concept illustration ·{' '}
        <button aria-pressed={square} onClick={() => set(!square)}>
          Square crop
        </button>
      </figcaption>
    </figure>
  );
}
export function Features({ items }: { items: ApplicationConfig['features'] }) {
  return (
    <div className="features">
      {items.map((f, i) => (
        <details name="feature" key={f.title} open={i === 0}>
          <summary>
            <span>0{i + 1}</span>
            {f.title}
          </summary>
          <p>{f.description}</p>
        </details>
      ))}
    </div>
  );
}

export function Gallery({
  shots,
  variant,
}: {
  shots: ApplicationConfig['screenshots'];
  variant?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, set] = useState(0);
  function move(next: number) {
    const el = ref.current;
    if (!el) return;
    const item = el.children[
      Math.max(0, Math.min(next, shots.length - 1))
    ] as HTMLElement;
    el.scrollTo({ left: item.offsetLeft });
  }
  return (
    <>
      <div
        className={'app-gallery ' + (variant ?? 'strip')}
        ref={ref}
        role="region"
        aria-label="Application screenshot gallery"
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          set(
            Math.round(
              el.scrollLeft / (el.children[1] as HTMLElement)?.offsetLeft,
            ) || 0,
          );
        }}
        onKeyDown={(e) => {
          const keys: Record<string, number> = {
            ArrowLeft: index - 1,
            ArrowRight: index + 1,
            Home: 0,
            End: shots.length - 1,
          };
          if (Object.hasOwn(keys, e.key)) {
            e.preventDefault();
            move(keys[e.key]);
          }
        }}
      >
        {shots.map((s, i) => (
          <figure key={i}>
            <div className="device">
              <Image width={360} height={720} src={s.src} alt={s.alt} />
            </div>
            <figcaption>{s.alt}</figcaption>
          </figure>
        ))}
      </div>
      {shots.length > 1 && (
        <div className="switch">
          <button
            aria-label="Previous screenshot"
            disabled={!index}
            onClick={() => move(index - 1)}
          >
            ←
          </button>
          <span aria-live="polite">
            {index + 1} / {shots.length}
          </span>
          <button
            aria-label="Next screenshot"
            disabled={index === shots.length - 1}
            onClick={() => move(index + 1)}
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

export function FrameStudy() {
  const [width, setWidth] = useState(200);
  return (
    <figure className="frame-study">
      <div aria-hidden="true">
        <div style={{ width: width / 4 + '%' }} />
      </div>
      <figcaption>Example frame · {width} × 230 px</figcaption>
      <label>
        Adjust width
        <input
          type="range"
          min="120"
          max="360"
          step="10"
          value={width}
          aria-valuetext={width + ' pixels'}
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </label>
    </figure>
  );
}
