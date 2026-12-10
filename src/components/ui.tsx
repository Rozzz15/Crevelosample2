import type { ReactNode } from 'react';

/* ---------- Accessible text splitting ---------- */

export type SplitPart = { text: string; className?: string };
export type SplitLineInput = string | SplitPart[] | { parts: SplitPart[]; className?: string };

type SplitProps = {
  lines: SplitLineInput[];
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span' | 'blockquote';
  mode?: 'lines' | 'chars' | 'words';
  className?: string;
  id?: string;
};

const normalise = (line: SplitLineInput) =>
  typeof line === 'string'
    ? { parts: [{ text: line }], className: undefined }
    : Array.isArray(line)
      ? { parts: line, className: undefined }
      : line;

/**
 * Splits a headline into masked lines (and optionally words / characters)
 * while keeping a single, clean text node for assistive technology.
 */
export function Split({ lines, as: Tag = 'div', mode = 'lines', className, id }: SplitProps) {
  const norm = lines.map(normalise);
  const plain = norm.map((l) => l.parts.map((p) => p.text).join(' ')).join(' ');

  return (
    <Tag className={`split ${className ?? ''}`} id={id}>
      <span className="sr-only">{plain}</span>
      <span className="split__visual" aria-hidden="true">
        {norm.map((line, i) => (
          <span className={`split-line ${line.className ?? ''}`} key={i}>
            <span className="split-line__inner">
              {line.parts.map((part, p) => (
                <span className={`split-part ${part.className ?? ''}`} key={p}>
                  {mode === 'lines'
                    ? part.text
                    : part.text.split(' ').map((word, w, words) => (
                        <span key={w}>
                          <span className="split-word">
                            {mode === 'words'
                              ? word
                              : word.split('').map((ch, c) => (
                                  <span className="split-char" key={c}>
                                    {ch}
                                  </span>
                                ))}
                          </span>
                          {w < words.length - 1 ? ' ' : null}
                        </span>
                      ))}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/* ---------- Directional arrow ---------- */

type ArrowProps = { dir?: 'right' | 'up-right' | 'down' | 'up' | 'left'; size?: number; className?: string };

export function Arrow({ dir = 'right', size = 20, className }: ArrowProps) {
  const rot = { right: 0, 'up-right': -45, down: 90, up: -90, left: 180 }[dir];
  return (
    <svg
      className={`arrow ${className ?? ''}`}
      data-dir={dir}
      style={{ ['--arrow-rot' as string]: `${rot}deg` }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 12h17.5M13.5 5l7.5 7-7.5 7" />
    </svg>
  );
}

/* ---------- CTA with text replacement ---------- */

type CtaProps = {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: ArrowProps['dir'];
  external?: boolean;
};

export function Cta({ href, children, className, arrow = 'right', external }: CtaProps) {
  return (
    <a
      className={`cta ${className ?? ''}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      data-cursor="Open"
    >
      <span className="cta__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <Arrow dir={arrow} />
    </a>
  );
}

/* ---------- Editorial label ---------- */

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={`label ${className ?? ''}`}>{children}</p>;
}
