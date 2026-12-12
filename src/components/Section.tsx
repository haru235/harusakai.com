import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
};

/** A page section: a small numbered label on the left, content on the right. */
export function Section({ id, index, label, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="scroll-mt-20 border-t border-line pt-6 pb-16 md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8"
    >
      <h2
        id={`${id}-label`}
        className="mb-6 font-mono text-xs tracking-[0.08em] text-faint uppercase md:mb-0 md:pt-1"
      >
        {index} / {label}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-xs tracking-[0.04em] text-faint ${className}`}>{children}</span>;
}
