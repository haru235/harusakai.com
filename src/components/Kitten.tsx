import Image from "next/image";

export type KittenPose = "stand" | "walk" | "run" | "sit" | "sleep";

// Silhouettes from Logos by Nick's "26 Vector Cat Silhouettes" (traced from
// public domain images; free for personal and commercial use, no attribution
// required): https://logosbynick.com/vector-cat-silhouettes/
// Tinted gray and turned to face right.
const POSES = [
  { name: "walk", src: "/images/kitten/walk.svg", width: 17, height: 19 },
  { name: "run", src: "/images/kitten/run.svg", width: 20, height: 18 },
  { name: "sit", src: "/images/kitten/sit.svg", width: 12, height: 20 },
  { name: "sleep", src: "/images/kitten/sleep.svg", width: 22, height: 11 },
] as const;

/**
 * The kitten that walks along the header. All poses are rendered up front so
 * switching between them never waits on a download; CSS shows the one that
 * matches the current pose ("stand" uses the walking picture).
 */
export function Kitten({ pose }: { pose: KittenPose }) {
  const shown = pose === "stand" ? "walk" : pose;
  return (
    <div className="kitten">
      {POSES.map((p) => (
        <Image
          key={p.name}
          src={p.src}
          alt=""
          width={p.width}
          height={p.height}
          unoptimized
          priority
          data-shown={p.name === shown}
          className="kitten-pose"
        />
      ))}
    </div>
  );
}
