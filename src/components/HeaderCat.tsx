"use client";

import Image from "next/image";
import { useState } from "react";

const REACTIONS = ["hop", "spin", "wiggle", "flip", "heart"] as const;
type Reaction = (typeof REACTIONS)[number];

const SOUNDS = ["mrrp", "meow", "nya", "purr", "mew"];
const RARE_SOUNDS = ["*yawns*", "feed me", "=^.^="];

function pick<T>(items: readonly T[], avoid?: T): T {
  const pool = items.length > 1 && avoid !== undefined ? items.filter((i) => i !== avoid) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** The header logo. Click it and the cat reacts in a random way. */
export function HeaderCat() {
  const [click, setClick] = useState<{ n: number; reaction: Reaction; text: string } | null>(null);

  function onClick() {
    const reaction = pick(REACTIONS, click?.reaction);
    const text =
      reaction === "heart" ? "♥" : Math.random() < 0.1 ? pick(RARE_SOUNDS) : pick(SOUNDS, click?.text);
    setClick({ n: (click?.n ?? 0) + 1, reaction, text });
  }

  return (
    <button type="button" onClick={onClick} aria-label="Say hi to the cat" className="relative -m-1 cursor-pointer p-1">
      <Image
        key={click?.n ?? 0}
        src="/images/cat.png"
        alt=""
        width={30}
        height={21}
        priority
        className={click ? `cat-react-${click.reaction}` : ""}
      />
      {click && (
        <span key={`bubble-${click.n}`} role="status" className="cat-bubble" data-heart={click.reaction === "heart"}>
          {click.text}
        </span>
      )}
    </button>
  );
}
