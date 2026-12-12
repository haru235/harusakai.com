export type KittenPose = "stand" | "walk" | "run" | "sit" | "sleep";

const FUR = "#b4b4bc";
const INK = "var(--color-ink)";
const COLLAR = "var(--color-accent)";

// Fluffy outlines: ellipses with a scalloped edge (generated once, then pasted here).
const BODY =
  "M25.1 14.2 Q25.95 15.47 24.45 16.42 Q24.51 17.81 22.58 18.3 Q21.85 19.6 19.79 19.56 Q18.38 20.57 16.5 20 Q14.62 20.57 13.21 19.56 Q11.15 19.6 10.42 18.3 Q8.49 17.81 8.55 16.42 Q7.05 15.47 7.9 14.2 Q7.05 12.93 8.55 11.98 Q8.49 10.59 10.42 10.1 Q11.15 8.8 13.21 8.84 Q14.62 7.83 16.5 8.4 Q18.38 7.83 19.79 8.84 Q21.85 8.8 22.58 10.1 Q24.51 10.59 24.45 11.98 Q25.95 12.93 25.1 14.2 Z";
const HEAD =
  "M33.8 9.2 Q34.25 10.6 33.19 11.67 Q32.93 13.11 31.47 13.66 Q30.56 14.85 28.98 14.76 Q27.6 15.47 26.22 14.76 Q24.64 14.85 23.73 13.66 Q22.27 13.11 22.01 11.67 Q20.95 10.6 21.4 9.2 Q20.95 7.8 22.01 6.73 Q22.27 5.29 23.73 4.74 Q24.64 3.55 26.22 3.64 Q27.6 2.93 28.98 3.64 Q30.56 3.55 31.47 4.74 Q32.93 5.29 33.19 6.73 Q34.25 7.8 33.8 9.2 Z";
const EARS = "M22.6 6.6 Q22.4 1.6 23.6 0.6 Q25.6 1.8 27.2 4.2 Z M28.4 4 Q30.6 1.4 32.4 1 Q33.2 3.2 32.8 6.6 Z";
const RUN_BODY =
  "M26.1 14.2 Q27.09 15.21 25.52 15.98 Q25.81 17.11 23.85 17.54 Q23.41 18.66 21.3 18.7 Q20.18 19.67 18.17 19.32 Q16.5 20.02 14.83 19.32 Q12.82 19.67 11.7 18.7 Q9.59 18.66 9.15 17.54 Q7.19 17.11 7.48 15.98 Q5.91 15.21 6.9 14.2 Q5.91 13.19 7.48 12.42 Q7.19 11.29 9.15 10.86 Q9.59 9.74 11.7 9.7 Q12.82 8.73 14.83 9.08 Q16.5 8.38 18.17 9.08 Q20.18 8.73 21.3 9.7 Q23.41 9.74 23.85 10.86 Q25.81 11.29 25.52 12.42 Q27.09 13.19 26.1 14.2 Z";
const SIT_BODY =
  "M26.2 16.2 Q26.81 17.6 25.55 18.63 Q25.38 20.11 23.72 20.58 Q22.81 21.85 21.07 21.66 Q19.6 22.47 18.13 21.66 Q16.39 21.85 15.48 20.58 Q13.82 20.11 13.65 18.63 Q12.39 17.6 13 16.2 Q12.39 14.8 13.65 13.77 Q13.82 12.29 15.48 11.82 Q16.39 10.55 18.13 10.74 Q19.6 9.93 21.07 10.74 Q22.81 10.55 23.72 11.82 Q25.38 12.29 25.55 13.77 Q26.81 14.8 26.2 16.2 Z";
const SLEEP_BODY =
  "M26.8 17.4 Q27.77 18.29 26.23 18.97 Q26.52 19.98 24.6 20.36 Q24.17 21.35 22.1 21.38 Q21 22.24 19.03 21.93 Q17.4 22.55 15.77 21.93 Q13.8 22.24 12.7 21.38 Q10.63 21.35 10.2 20.36 Q8.28 19.98 8.57 18.97 Q7.03 18.29 8 17.4 Q7.03 16.51 8.57 15.83 Q8.28 14.82 10.2 14.44 Q10.63 13.45 12.7 13.42 Q13.8 12.56 15.77 12.87 Q17.4 12.25 19.03 12.87 Q21 12.56 22.1 13.42 Q24.17 13.45 24.6 14.44 Q26.52 14.82 26.23 15.83 Q27.77 16.51 26.8 17.4 Z";
const SLEEP_HEAD =
  "M31.8 16.4 Q32.13 17.71 31.1 18.7 Q30.64 19.98 29.2 20.38 Q28.08 21.29 26.6 21 Q25.12 21.29 24 20.38 Q22.56 19.98 22.1 18.7 Q21.07 17.71 21.4 16.4 Q21.07 15.09 22.1 14.1 Q22.56 12.82 24 12.42 Q25.12 11.51 26.6 11.8 Q28.08 11.51 29.2 12.42 Q30.64 12.82 31.1 14.1 Q32.13 15.09 31.8 16.4 Z";

/**
 * The fluffy kitten that walks along the header: round head, cloud-edged body,
 * stubby legs and a thick tail, in soft gray with a blue collar so it reads as
 * a different cat from the white outline logo. Faces right (flip it with CSS
 * to face left). All poses share one box with the feet on the bottom edge.
 */
export function Kitten({ pose }: { pose: KittenPose }) {
  return (
    <svg
      viewBox="0 -1 36 23.5"
      width={29}
      height={19}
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

function Fluff({ d }: { d: string }) {
  return <path d={d} strokeWidth={0.6} />;
}

function Face({ eyes, nose }: { eyes: [number, number][]; nose: string }) {
  return (
    <g stroke="none" fill={INK}>
      {eyes.map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={0.85} />
      ))}
      <path d={nose} />
    </g>
  );
}

function Collar({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={COLLAR} strokeWidth={1.1} />;
}

function Walking() {
  return (
    <g>
      <path d="M9 13.4 C5.4 13.2 3.6 10.4 4.6 6.6" fill="none" strokeWidth={3.4} />
      <path className="kitten-legs-a" d="M11.4 17.6 L10.8 20.6 M14.6 18.4 L15.2 20.8 M19.6 18.4 L19 20.8 M22.6 17.6 L23.2 20.6" fill="none" strokeWidth={2.6} />
      <path className="kitten-legs-b" d="M11.4 17.6 L12 20.6 M14.6 18.4 L14 20.8 M19.6 18.4 L20.2 20.8 M22.6 17.6 L22 20.6" fill="none" strokeWidth={2.6} />
      <Fluff d={BODY} />
      <Fluff d={EARS} />
      <Fluff d={HEAD} />
      <Collar d="M23.2 13.6 Q27.4 16 31.6 13.8" />
      <Face eyes={[[26.2, 9.4], [30.4, 9.4]]} nose="M28 11.3 L28.9 11.3 L28.45 11.9 Z" />
    </g>
  );
}

function Running() {
  return (
    <g>
      <path d="M8.4 13.4 C5.6 13.2 3.2 12.6 0.8 11.2" fill="none" strokeWidth={3.4} />
      <path d="M10.2 16.6 L7 19.6 M13 17.6 L10.6 20.8 M20.6 17.6 L23.4 20.8 M23.4 16.6 L26.8 19.4" fill="none" strokeWidth={2.6} />
      <Fluff d={RUN_BODY} />
      <g transform="translate(1 0.6)">
        <Fluff d={EARS} />
        <Fluff d={HEAD} />
        <Collar d="M23.2 13.6 Q27.4 16 31.6 13.8" />
        <Face eyes={[[26.2, 9.4], [30.4, 9.4]]} nose="M28 11.3 L28.9 11.3 L28.45 11.9 Z" />
      </g>
    </g>
  );
}

function Sitting() {
  return (
    <g>
      <path d="M13.6 20.8 C9.6 21.6 7.2 20.4 7.6 17.2" fill="none" strokeWidth={3.4} />
      <Fluff d={SIT_BODY} />
      <path d="M16.6 21.2 h2.4 M21 21.2 h2.4" fill="none" strokeWidth={2.6} />
      <Fluff d="M15 5.2 Q14.8 0.2 16 -0.8 Q18 0.4 19.6 2.8 Z M20.8 2.6 Q23 0 24.8 -0.4 Q25.6 1.8 25.2 5.2 Z" />
      <Fluff d="M26.2 7.8 Q26.65 9.17 25.59 10.23 Q25.33 11.64 23.87 12.18 Q22.96 13.35 21.38 13.26 Q20 13.96 18.62 13.26 Q17.04 13.35 16.13 12.18 Q14.67 11.64 14.41 10.23 Q13.35 9.17 13.8 7.8 Q13.35 6.43 14.41 5.37 Q14.67 3.96 16.13 3.42 Q17.04 2.25 18.62 2.34 Q20 1.64 21.38 2.34 Q22.96 2.25 23.87 3.42 Q25.33 3.96 25.59 5.37 Q26.65 6.43 26.2 7.8 Z" />
      <Collar d="M15.6 12.4 Q20 14.6 24.4 12.4" />
      <Face eyes={[[18.6, 8], [22.8, 8]]} nose="M20.4 9.9 L21.3 9.9 L20.85 10.5 Z" />
    </g>
  );
}

function Sleeping() {
  return (
    <g>
      <Fluff d={SLEEP_BODY} />
      <path d="M8.6 20 C6.4 21.4 4.6 20.4 4.8 18.2" fill="none" strokeWidth={3.4} />
      <Fluff d="M22.6 14.2 Q22.2 10.4 23.4 9.6 Q25 10.6 26.2 12.6 Z M27.4 12.4 Q29.2 10.4 30.6 10.2 Q31.2 12 30.8 14.6 Z" />
      <Fluff d={SLEEP_HEAD} />
      <path d="M24.4 16.6 q0.8 0.7 1.6 0 M28 16.6 q0.8 0.7 1.6 0" fill="none" stroke={INK} strokeWidth={0.8} />
    </g>
  );
}
