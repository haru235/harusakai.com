"use client";

import Image from "next/image";
import { useState } from "react";

const SOUNDS = ["mrrp", "meow", "nya", "purr"];

/** The header logo. Click it and the cat hops and says something. */
export function HeaderCat() {
  const [clicks, setClicks] = useState(0);
  const sound = SOUNDS[(clicks - 1) % SOUNDS.length];

  return (
    <button
      type="button"
      onClick={() => setClicks((c) => c + 1)}
      aria-label="Say hi to the cat"
      className="relative -m-1 cursor-pointer p-1"
    >
      <Image
        key={clicks}
        src="/images/cat.png"
        alt=""
        width={30}
        height={21}
        priority
        className={clicks > 0 ? "cat-hop" : ""}
      />
      {clicks > 0 && (
        <span key={`bubble-${clicks}`} role="status" className="cat-bubble">
          {sound}
        </span>
      )}
    </button>
  );
}
