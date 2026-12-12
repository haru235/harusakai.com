export type KittenPose = "stand" | "walk" | "run" | "sit" | "sleep";

const INK = "var(--color-ink)";
const LINE = "var(--color-fg)";
const COLLAR = "var(--color-accent)";

/**
 * The little kitten that walks along the header. Line art in the same spirit
 * as the logo cat, but rounder, with a blue collar. Faces right; flip it with
 * CSS to face left. All poses share one 34×20 box with the feet on the bottom.
 */
export function Kitten({ pose }: { pose: KittenPose }) {
  return (
    <svg
      viewBox="0 0 34 20"
      width={30}
      height={18}
      fill="none"
      stroke={LINE}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block overflow-visible"
    >
      {pose === "sit" ? <Sitting /> : pose === "sleep" ? <Sleeping /> : pose === "run" ? <Running /> : <Walking />}
    </svg>
  );
}

function Head({ cx, cy, sleeping = false }: { cx: number; cy: number; sleeping?: boolean }) {
  return (
    <g>
      <path d={`M${cx - 2.6} ${cy - 1.8} L${cx - 2.2} ${cy - 5.4} L${cx - 0.2} ${cy - 3.3}`} fill={INK} />
      <path d={`M${cx + 0.9} ${cy - 3.3} L${cx + 3} ${cy - 5.3} L${cx + 3.1} ${cy - 1.6}`} fill={INK} />
      <circle cx={cx} cy={cy} r={3.5} fill={INK} />
      {sleeping ? (
        <path d={`M${cx + 0.4} ${cy + 0.1} q0.9 0.8 1.8 0`} strokeWidth={1.1} />
      ) : (
        <circle cx={cx + 1.3} cy={cy - 0.2} r={0.6} fill={LINE} stroke="none" />
      )}
    </g>
  );
}

function Walking() {
  return (
    <g>
      <path d="M8.5 9 Q4 8.5 4.5 3.5" />
      <g className="kitten-legs-a">
        <path d="M11 13.5 L10 19 M14 13.5 L15 19 M20 13.5 L19 19 M23 13.5 L24 19" />
      </g>
      <g className="kitten-legs-b">
        <path d="M11 13.5 L12 19 M14 13.5 L13 19 M20 13.5 L21 19 M23 13.5 L22 19" />
      </g>
      <rect x={8.5} y={6} width={17} height={8} rx={4} fill={INK} />
      <Head cx={27.2} cy={6.6} />
      <circle cx={24.6} cy={10.6} r={1.2} fill={COLLAR} stroke="none" />
    </g>
  );
}

function Running() {
  return (
    <g>
      <path d="M8.5 9.5 Q4 9.8 0.8 8.6" />
      <path d="M11 13 L6 16.5 M13 14 L9.5 19 M21.5 14 L26 18.5 M23.5 12.5 L29.5 15" />
      <rect x={8.5} y={7} width={18} height={7} rx={3.5} fill={INK} />
      <Head cx={28.3} cy={7.6} />
      <circle cx={25.6} cy={11.5} r={1.2} fill={COLLAR} stroke="none" />
    </g>
  );
}

function Sitting() {
  return (
    <g>
      <path d="M11 18.5 Q5 19.5 5.5 14.5" />
      <path d="M10.5 19 Q9 11 14.5 8.5 L17.5 8.5 Q21 10.5 20.5 19 Z" fill={INK} />
      <path d="M18.5 12.5 L19 19" />
      <Head cx={18.4} cy={5.4} />
      <circle cx={17} cy={9.6} r={1.2} fill={COLLAR} stroke="none" />
    </g>
  );
}

function Sleeping() {
  return (
    <g>
      <path d="M6.5 19 Q6.5 11.5 15 11.5 Q23 11.5 24 19 Z" fill={INK} />
      <path d="M7 18.6 Q13 21 19 18.4" />
      <Head cx={22.8} cy={15} sleeping />
    </g>
  );
}
