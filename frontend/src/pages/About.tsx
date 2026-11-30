import { useState } from "react";
import type { Fact, Profile } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { Arrow, ErrorNote, Film, Loading, PaperClip, Reveal, Tape } from "../components";

const FRAMES = [
  { src: "/photos/notebook.jpg", alt: "An open notebook", caption: "the work", rotate: "-rotate-3" },
  { src: "/photos/puzzle.jpg", alt: "Puzzle pieces", caption: "the slow hobbies", rotate: "rotate-2" },
  { src: "/photos/map.jpg", alt: "A map on a table", caption: "the wanting to go", rotate: "-rotate-1" },
  { src: "/photos/flowers.jpg", alt: "Flowers", caption: "the softer things", rotate: "rotate-3" },
];

export default function About() {
  usePageTitle("About Me");
  const { data, error, loading } = useFetch<{ profile: Profile; facts: Fact[] }>("/api/public/about");
  const [active, setActive] = useState(0);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "About could not be opened."} />;
  const { profile, facts } = data;
  const interests = (profile.interests || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const blocks = [
    ["Profession", profile.profession],
    ["Personality", profile.personality],
    ["Dreams", profile.dreams],
    ["Current priorities", profile.priorities],
  ];
  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
      <header className="relative pt-12 text-center md:pt-16">
        <h1 className="font-hand text-5xl text-sea md:text-7xl">It's a pleasure to meet you!</h1>
        <p className="mt-3 font-hand text-3xl">
          {profile.name}, {profile.ageLabel?.toLowerCase()}
        </p>
        <Arrow className="mx-auto mt-2 h-14 w-28" />
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FRAMES.map((frame) => (
          <figure key={frame.src} className={`relative bg-white p-2 pb-8 shadow-photo ${frame.rotate}`}>
            <Tape className="-top-2 left-4 -rotate-6" />
            <PaperClip className="absolute -right-1 -top-4 h-10 w-7" />
            <Film src={frame.src} alt={frame.alt} className="torn h-44 w-full" />
            <figcaption className="absolute inset-x-0 bottom-1 text-center font-hand text-xl">{frame.caption}</figcaption>
          </figure>
        ))}
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        {(profile.story || "").split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mb-4 text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {blocks.map(([label, text]) => (
          <article key={label} className="bg-sand/70 p-5">
            <h2 className="font-hand text-3xl text-sea">{label}</h2>
            <p className="mt-2 leading-relaxed">{text}</p>
          </article>
        ))}
      </div>

      {interests.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-2">
          {interests.map((interest) => (
            <li key={interest} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
              {interest}
            </li>
          ))}
        </ul>
      )}

      <section className="mt-16">
        <h2 className="text-center font-serif text-4xl uppercase tracking-[-0.03em] md:text-6xl">25 things about me</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-sm text-mute">
          Tap a number. The ones still marked as placeholders are waiting for my own facts.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {facts.map((fact, index) => {
            const open = active === index;
            return (
              <button
                key={fact.id}
                type="button"
                aria-pressed={open}
                onClick={() => setActive(index)}
                className={`min-h-28 p-3 text-left shadow-photo transition ${open ? "bg-white" : "bg-sand/80 hover:-translate-y-0.5"}`}
              >
                <span className="font-hand text-3xl text-sea">{fact.position}</span>
                {open && <span className="mt-2 block font-serif text-lg leading-snug">{fact.body}</span>}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
