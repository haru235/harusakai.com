export type KittenPose = "stand" | "walk" | "run" | "sit" | "sleep";

const FUR = "var(--color-soft)";
const LEG = 5.6;

/**
 * The kitten that walks along the header: a solid silhouette with a big round
 * head, small ears, a short body and chunky legs. Faces right (flip it with
 * CSS to face left). Every pose stands on the same ground line.
 */
export function Kitten({ pose }: { pose: KittenPose }) {
  return (
    <svg
      viewBox="4 2 51 37"
      width={28}
      height={20}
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

function Line({ d, w = LEG }: { d: string; w?: number }) {
  return <path d={d} fill="none" strokeWidth={w} />;
}

function Head({ dx = 0, dy = 0, scale = 1 }: { dx?: number; dy?: number; scale?: number }) {
  return (
    <g transform={`translate(${dx} ${dy}) scale(${scale})`}>
      <path d="M38 10.6 L39.6 5.2 L43.4 8 Z M45.4 7.6 L49.4 5 L50.6 11 Z" strokeWidth={1.8} />
      <ellipse cx={44.2} cy={14.6} rx={8.8} ry={8} stroke="none" />
      <ellipse cx={51.4} cy={17} rx={3.4} ry={3} stroke="none" />
    </g>
  );
}

function Body({ tilt = 8 }: { tilt?: number }) {
  return (
    <>
      <ellipse cx={27.6} cy={23.4} rx={11.4} ry={7.6} stroke="none" transform={`rotate(${tilt} 27.6 23.4)`} />
      <Line d="M33 23.6 L41.6 18.6" w={12} />
    </>
  );
}

function Tail() {
  return (
    <>
      <Line d="M18.6 19.6 C15 18 14.6 13 17 9 C18.6 6.4 18.4 4.6 17.2 3.4" w={4} />
      <Line d="M19 20 C17 18.6 16 16.8 15.8 15" w={6} />
    </>
  );
}

function Walking() {
  return (
    <g>
      <Tail />
      <g className="kitten-legs-a">
        <Line d="M37 27 L42 31 L47.4 32.2" />
        <Line d="M34 28 L33.6 36.6" />
        <Line d="M20.4 26.6 L16.4 31.4 L13.8 36.6" w={6.2} />
        <Line d="M24 28.6 L26 36.6" />
      </g>
      <g className="kitten-legs-b">
        <Line d="M36.6 27.4 L38.4 36.6" />
        <Line d="M34 28 L31 32 L30.6 36.6" />
        <Line d="M20.4 26.6 L19.6 36.6" w={6.2} />
        <Line d="M24 28.6 L22.2 32.4 L23 36.6" />
      </g>
      <Body />
      <Head />
    </g>
  );
}

function Running() {
  return (
    <g>
      <Line d="M18.6 21 C14 20.4 10.4 18 8 14" w={4} />
      <Line d="M36.4 26 L42.4 28.6 L49 28.4" />
      <Line d="M34.4 27.6 L39.4 32 L44.6 33.6" />
      <Line d="M20 26 L13.6 29.6 L8 30.4" w={6.2} />
      <Line d="M23.6 28 L19.4 32.6 L14.6 34.6" />
      <Body tilt={3} />
      <Head dx={0.4} dy={1} />
    </g>
  );
}

function Sitting() {
  return (
    <g>
      <Line d="M22 36.8 C14 37.8 10.4 35.6 11 31" w={4} />
      <path
        d="M19.6 37.6 C16 37.6 15.4 32 16.8 27.6 C18.2 23 21.6 19.8 26.4 19.8 C31.4 19.8 33.6 24 33.8 28.6 C34 32.6 33.4 35.8 32.6 37.6 Z"
        stroke="none"
      />
      <Line d="M30.4 28 L30.8 37" />
      <Line d="M27 29 L26.8 37" />
      <Head dx={-17.6} dy={2.6} />
    </g>
  );
}

function Sleeping() {
  return (
    <g>
      <path
        d="M10.4 37.6 C9.8 31 15.6 27.4 24.4 27.4 C32.4 27.4 38.6 30.4 39 35.6 C39.2 37 38.4 37.6 37 37.6 Z"
        stroke="none"
      />
      <Line d="M11.4 37 C7.6 37.8 5.6 36.4 6.4 33.6" w={4} />
      <Head dx={-8.8} dy={17} scale={0.86} />
    </g>
  );
}
