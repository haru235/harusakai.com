"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content";
import { Tags } from "@/components/Section";

/**
 * Project list. On wide screens the screenshot of the hovered (or focused)
 * project shows in a sticky panel beside the list; on small screens each row
 * carries its own screenshot.
 */
export function Work({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
      <ul className="border-t border-line">
        {projects.map((p, i) => {
          const isActive = i === active;
          return (
            <li
              key={p.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`-mx-3 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 border-b border-line px-3 py-4 transition-colors lg:rounded-lg ${
                isActive ? "lg:bg-panel" : ""
              }`}
            >
              <span className={`pt-0.5 font-mono text-xs ${isActive ? "lg:text-accent" : "text-faint"}`}>
                {p.year}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium">{p.title}</h3>
                  <ProjectLinks project={p} />
                </div>
                <p className="mt-1 text-sm leading-relaxed text-soft">{p.summary}</p>
                <Tags items={p.stack} className="mt-3" />
                <div className="mt-4 max-w-md overflow-hidden rounded-md border border-line lg:hidden">
                  <Image
                    src={p.image}
                    alt={`Screenshot of ${p.title}`}
                    width={800}
                    height={500}
                    sizes="(max-width: 1024px) 90vw, 1px"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:block">
        <div className="sticky top-24 overflow-hidden rounded-xl border border-line bg-panel">
          <Image
            key={current.image}
            src={current.image}
            alt={`Screenshot of ${current.title}`}
            width={960}
            height={720}
            sizes="(min-width: 1024px) 480px, 1px"
            className="aspect-[4/3] w-full object-cover object-top"
          />
          <p className="border-t border-line px-3 py-2 font-mono text-xs text-faint">{current.title}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.code && !project.live) {
    return project.note ? <span className="font-mono text-xs text-faint">{project.note}</span> : null;
  }
  return (
    <span className="flex gap-4 font-mono text-xs">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="text-soft hover:text-accent">
          Live ↗
        </a>
      )}
      {project.code && (
        <a href={project.code} target="_blank" rel="noreferrer" className="text-soft hover:text-accent">
          Code ↗
        </a>
      )}
    </span>
  );
}
