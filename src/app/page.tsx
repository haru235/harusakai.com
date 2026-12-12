import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Mono, Section } from "@/components/Section";
import { Work } from "@/components/Work";
import { education, experience, profile, projects, skills } from "@/content";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-medium">
            <Image src="/images/cat.png" alt="" width={30} height={21} priority />
            Haru Sakai
          </a>
          <nav aria-label="Sections">
            <ul className="flex gap-5 text-sm text-soft">
              {nav.map((n, i) => (
                <li key={n.href} className={i < 2 ? "hidden sm:block" : ""}>
                  <a href={n.href} className="hover:text-fg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-6">
        <section id="top" className="pt-20 pb-24 md:pt-28 md:pb-32">
          <p className="flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-faint uppercase">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.role}
          </p>
          <h1 className="mt-5 text-6xl font-medium tracking-[-0.04em] sm:text-7xl md:text-8xl">{profile.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{profile.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <HeroLink href={profile.links.resume}>Résumé</HeroLink>
            <HeroLink href={profile.links.github}>GitHub</HeroLink>
            <HeroLink href={profile.links.linkedin}>LinkedIn</HeroLink>
            <HeroLink href="#contact" internal>
              Email
            </HeroLink>
          </ul>
        </section>

        <Section id="experience" index="01" label="Experience">
          <ol className="border-t border-line">
            {experience.map((job) => (
              <li
                key={job.title + job.org}
                className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[8rem_minmax(0,1fr)]"
              >
                <Mono className="pt-1">{job.period}</Mono>
                <div>
                  <h3 className="font-medium">
                    {job.title}
                    <span className="font-normal text-soft">, {job.org}</span>
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-soft">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="work" index="02" label="Work">
          <Work projects={projects} />
        </Section>

        <Section id="about" index="03" label="About">
          <div>
            <div className="space-y-10">
              <div>
                <h3 className="mb-4 text-sm font-medium">Stack</h3>
                <dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
                  {skills.map((s) => (
                    <div key={s.group}>
                      <dt>
                        <Mono>{s.group}</Mono>
                      </dt>
                      <dd className="mt-1 leading-relaxed text-soft">{s.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="mb-4 text-sm font-medium">Education</h3>
                <ul className="space-y-4 text-sm">
                  {education.map((e) => (
                    <li key={e.school} className="grid gap-x-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
                      <Mono className="pt-0.5">{e.period}</Mono>
                      <div>
                        <p>
                          {e.school}
                          <span className="text-soft">, {e.detail}</span>
                        </p>
                        {e.notes.length > 0 && <p className="mt-1 text-soft">{e.notes.join(" · ")}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-soft">
                <Mono>Spoken</Mono>
                <br />
                Japanese (native), English (fluent)
              </p>
            </div>
          </div>
        </Section>

        <Section id="contact" index="04" label="Contact">
          <p className="mb-6 max-w-lg text-soft">
            If you&apos;d like to talk about a role or a project, send me a note here and I&apos;ll reply by
            email.
          </p>
          <ContactForm />
        </Section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 border-t border-line px-6 py-8">
        <Mono>© Haru Sakai</Mono>
        <Mono>Built with Next.js · {profile.location}</Mono>
      </footer>
    </>
  );
}

function HeroLink({ href, children, internal }: { href: string; children: React.ReactNode; internal?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}
        className="border-b border-line pb-0.5 transition-colors hover:border-accent hover:text-accent"
      >
        {children}
        {!internal && <span aria-hidden="true"> ↗</span>}
      </a>
    </li>
  );
}
