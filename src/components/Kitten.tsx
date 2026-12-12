export type KittenPose = "stand" | "walk" | "run" | "sit" | "sleep";

const FUR = "var(--color-soft)";
const INK = "var(--color-ink)";
const COLLAR = "var(--color-accent)";

const BODY =
  "M10 11.2 C10 8.6 12.5 7.6 16 7.8 C20 8 24 7.4 27.6 7.8 C30.2 8.2 31.2 10 30.8 12.2 C30.5 14.2 29 15.4 26.6 15.2 C22.2 14.8 18.2 14.6 14.6 14.9 C11.8 15.1 10 13.8 10 11.2 Z";
const TAIL_UP = "M10.6 10.4 C6.4 10.2 4.2 7.6 5.2 3.8 C5.6 2.4 6.6 1.8 7.5 2.2";

/**
 * The kitten that walks along the header: a soft-gray silhouette with a blue
 * collar, so it reads as a different cat from the white outline logo. Faces
 * right (flip it with CSS to face left). All poses share one 40×22 box with
 * the feet on the bottom edge.
 */
export function Kitten({ pose }: { pose: KittenPose }) {
  return (
    <svg
      viewBox="0 0 40 22"
      width={33}
      height={18}
      fill={FUR}
      stroke={FUR}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block overflow-visible"
    >
      {pose === "sit" ? <Sitting /> : pose === "sleep" ? <Sleeping /> : pose === "run" ? <Running /> : <Walking />}
    </svg>
  );
}

/** Ears, head and muzzle, drawn with the head centred at (31.6, 5.9). */
function Head({ dx = 0, dy = 0, eye = true }: { dx?: number; dy?: number; eye?: boolean }) {
  return (
    <g transform={`translate(${dx} ${dy})`} stroke="none">
      <path d="M28.6 5 L29 0.9 L31.3 3.2 Z M32.3 3 L34.7 1 L34.8 4.9 Z" />
      <ellipse cx={31.6} cy={5.9} rx={3.4} ry={3.1} />
      <ellipse cx={34.2} cy={6.9} rx={1.15} ry={0.95} />
      {eye && <ellipse cx={32.7} cy={5.6} rx={0.55} ry={0.45} fill={INK} />}
    </g>
  );
}

function Collar({ dx = 0, dy = 0 }: { dx?: number; dy?: number }) {
  return (
    <path
      d="M29.2 8.4 Q30.2 9.9 31.8 9.3"
      transform={`translate(${dx} ${dy})`}
      fill="none"
      stroke={COLLAR}
      strokeWidth={1.3}
    />
  );
}

function Walking() {
  return (
    <g>
      <path d={TAIL_UP} fill="none" strokeWidth={1.8} />
      <path className="kitten-legs-a" d="M13.2 13.5 L12.3 21.4 M15.6 14 L16.4 21.4 M25.6 13.8 L25 21.4 M27.8 13.2 L28.6 21.4" fill="none" strokeWidth={2.1} />
      <path className="kitten-legs-b" d="M13.2 13.5 L14.4 21.4 M15.6 14 L14.6 21.4 M25.6 13.8 L27 21.4 M27.8 13.2 L26.8 21.4" fill="none" strokeWidth={2.1} />
      <path d={BODY} stroke="none" />
      <Head />
      <Collar />
    </g>
  );
}

function Running() {
  return (
    <g>
      <path d="M10.6 10.8 C7.5 10.6 4.5 10 1.6 8.4" fill="none" strokeWidth={1.8} />
      <path d="M13 13.6 L7.6 17.6 M15.2 14.2 L11.2 20.2 M26.4 13.8 L31.4 19.6 M28.4 12.8 L34.6 16" fill="none" strokeWidth={2.1} />
      <path
        d="M10 11.6 C10 9.2 12.5 8.4 16 8.6 C20 8.8 24 8.2 27.6 8.6 C30.2 9 31.2 10.6 30.8 12.6 C30.5 14.4 29 15.4 26.6 15.2 C22.2 14.9 18.2 14.8 14.6 15 C11.8 15.2 10 14 10 11.6 Z"
        stroke="none"
      />
      <Head dx={1} dy={1.2} />
      <Collar dx={1} dy={1.2} />
    </g>
  );
}

function Sitting() {
  return (
    <g>
      <path d="M14 21.2 C9.6 21.8 6.6 20.8 7 18" fill="none" strokeWidth={1.8} />
      <path
        d="M14.2 21.6 C12 21.6 11.4 18.8 12 15.8 C12.8 11.8 15.2 9.6 18.4 9.4 C21 9.3 22.6 11 23 13.6 C23.4 16.6 23.2 19.6 22.8 21.6 Z"
        stroke="none"
      />
      <path d="M21.6 14 L21.9 21.4" fill="none" strokeWidth={2.1} />
      <Head dx={-11.4} dy={1.2} />
      <Collar dx={-11.4} dy={1.4} />
    </g>
  );
}

function Sleeping() {
  return (
    <g>
      <path d="M8 21.6 C8 16.6 12 14.2 18 14.2 C23.6 14.2 27 16.4 27.4 21.6 Z" stroke="none" />
      <path d="M8.6 21.2 C6.6 21.8 5.4 20.6 5.9 19" fill="none" strokeWidth={1.8} />
      <Head dx={-5.6} dy={12.2} eye={false} />
      <path d="M26.6 18 q0.8 0.6 1.6 0" fill="none" stroke={INK} strokeWidth={0.8} />
    </g>
  );
}
