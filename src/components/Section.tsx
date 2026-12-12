import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
};

/** A page section: a small number above a large heading, content below. */
export function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line pt-8 pb-14">
      <p className="font-mono text-xs text-faint" aria-hidden="true">
        {index}
      </p>
      <h2 id={`${id}-title`} className="mt-1 mb-8 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-xs tracking-[0.04em] text-faint ${className}`}>{children}</span>;
}

export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line bg-panel px-2 py-0.5 text-xs text-fg/85">
          {t}
        </li>
      ))}
    </ul>
  );
}
