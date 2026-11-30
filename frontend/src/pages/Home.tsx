import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { HomeData } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { Arrow, CircleWord, ErrorNote, Film, GhostButton, InkButton, Loading, PaperClip, Reveal, Star, Tape } from "../components";

const CONTENTS = [
  ["About Me", "A scrapbook introduction, and twenty-five small facts.", "/about"],
  ["Vision Board", "The life I am dreaming of, pinned up by category.", "/vision"],
  ["Goals", "Twenty-five goals for this year, with a wall for the ones I finish.", "/goals"],
  ["Wishlist", "A few things I would love to own, and a quiet way to reserve one.", "/wishlist"],
  ["Bucket list", "Things I want to experience before twenty-six.", "/bucket"],
  ["Currently", "What I am learning, building, reading, and living.", "/now"],
  ["Experiments", "Business ideas that might become something.", "/experiments"],
  ["Journal", "Notes from the year, when I choose to share them.", "/journal"],
  ["Lessons", "Things life is teaching me.", "/lessons"],
  ["Memories", "A photo archive waiting for the real photographs.", "/archive"],
  ["Guestbook", "Leave a little something here.", "/guestbook"],
  ["Yearly archive", "Chapter 25, and the chapters that will follow.", "/chapters"],
];

export default function Home() {
  usePageTitle("Home");
  const { data, error, loading } = useFetch<HomeData>("/api/public/home");
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The homepage could not be opened."} />;
  const { settings, numbers, goals } = data;
  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-12 text-center md:px-8 md:pt-16">
        <p className="font-hand text-3xl text-sea md:text-4xl">{settings.tagline}</p>
        <h1 className="mx-auto mt-3 max-w-4xl font-serif text-[clamp(3.5rem,9vw,7.6rem)] font-medium uppercase leading-[0.84] tracking-[-0.035em]">
          Hello,
          <br />
          twenty-
          <CircleWord>five.</CircleWord>
        </h1>
        <p className="mt-6 font-sans text-xs uppercase tracking-[0.22em] text-mute">
          {settings.ownerName} · turning {settings.chapterNumber}
        </p>
        <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ink/80">{settings.heroSupport}</p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mute">{settings.heroSecond}</p>
        <Countdown birthday={settings.birthday} />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <InkButton onClick={() => document.getElementById("contents")?.scrollIntoView({ behavior: "smooth" })}>
            Explore my chapter
          </InkButton>
          <GhostButton to="/about">Get to know me</GhostButton>
        </div>
      </section>

      <Scrapbook dateLabel={settings.annotationDate || "December, 2026"} />

      <div className="scroll-cue pb-8 text-center">
        <span className="inline-block font-hand text-2xl text-mute">scroll</span>
      </div>

      <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-20">
        <div>
          <p className="font-hand text-3xl text-sea">a small introduction</p>
          <h2 className="mt-2 font-serif text-4xl font-medium leading-tight md:text-6xl">
            {settings.welcomeTitle}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80">{settings.welcomeBody}</p>
          <p className="mt-4 max-w-xl font-serif text-2xl italic text-ink/80">{settings.altTagline}</p>
        </div>
        <div className="relative bg-white p-6 shadow-photo">
          <Tape className="-top-3 left-8 -rotate-3" />
          <p className="font-hand text-3xl text-sea">Life in numbers</p>
          <p className="mt-1 text-sm text-mute">These change as the year does.</p>
          <dl className="mt-5 space-y-3">
            {numbers.map((row) => (
              <div key={row.key} className="flex items-baseline justify-between gap-4 border-b border-dotted border-ink/20 pb-2">
                <dt className="font-serif text-xl">{row.label}</dt>
                <dd className="font-hand text-3xl text-sea">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-hand text-2xl text-wax">
            {goals.completed} / {goals.total} goals completed
          </p>
        </div>
      </Reveal>

      <section id="contents" className="mx-auto max-w-6xl px-5 py-8 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl md:text-5xl">Open the chapter</h2>
          <Star className="hidden h-10 w-10 md:block" />
        </div>
        <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {CONTENTS.map(([title, text, href], index) => (
            <li key={href}>
              <Link to={href} className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 py-4">
                <span className="font-hand text-2xl text-sea">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-2xl group-hover:text-sea md:text-3xl">{title}</span>
                  <span className="text-sm text-mute">{text}</span>
                </span>
                <span aria-hidden="true" className="font-serif text-2xl text-mute group-hover:text-ink">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-serif text-4xl md:text-5xl">The years, kept</h2>
        <p className="mt-2 max-w-lg text-sm text-mute">Every birthday can open another chapter. This is the start of the shelf.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {data.chapters.map((chapter) => (
            <Link key={chapter.id} to="/chapters" className="relative block bg-white p-6 shadow-photo transition hover:-translate-y-1">
              <p className="font-hand text-2xl text-sea">{chapter.spanLabel}</p>
              <h3 className="mt-2 font-serif text-4xl">{chapter.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{chapter.summary}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.16em]">{chapter.status === "ACTIVE" ? "Open" : "Sealed for now"}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Countdown({ birthday }: { birthday: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const target = new Date(`${birthday}T00:00:00`);
  const diff = target.getTime() - now.getTime();
  if (Number.isNaN(target.getTime())) return null;
  if (diff <= 0) {
    const day = Math.floor(-diff / 86400000) + 1;
    return <p className="mt-8 font-hand text-3xl text-sea">Day {day} of this chapter</p>;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const parts = [
    ["days", days],
    ["hours", hours],
    ["minutes", minutes],
    ["seconds", seconds],
  ] as const;
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-4" aria-label="Countdown to the birthday">
      {parts.map(([label, value]) => (
        <div key={label} className="min-w-16">
          <div className="font-serif text-4xl leading-none">{String(value).padStart(2, "0")}</div>
          <div className="font-hand text-xl text-mute">{label}</div>
        </div>
      ))}
    </div>
  );
}

function Scrapbook({ dateLabel }: { dateLabel: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-6 md:px-8" aria-label="Scrapbook collage">
      <div className="grid items-center gap-8 lg:grid-cols-[150px_minmax(0,1fr)_150px]">
        <figure className="relative mx-auto w-40 -rotate-6 bg-white p-2 pb-8 shadow-photo lg:w-full">
          <Tape className="-top-3 left-6 rotate-6" />
          <Film src="/photos/books.jpg" alt="A stack of books" className="h-36 w-full" />
          <figcaption className="absolute inset-x-0 bottom-1 text-center font-hand text-xl">this is me!</figcaption>
          <Arrow className="absolute -bottom-8 -right-6 hidden h-12 w-20 lg:block" />
        </figure>
        <div className="book">
          <div className="page left p-4 sm:p-6">
            <p className="font-hand text-3xl text-sea">notes</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="relative">
                <Tape className="-top-2 left-3 -rotate-6" />
                <Film src="/photos/puzzle.jpg" alt="Jigsaw puzzle pieces" className="h-28 w-full sm:h-36" />
                <p className="text-center font-hand text-lg">puzzles</p>
              </div>
              <div className="relative mt-5">
                <PaperClip className="absolute -left-2 -top-4 z-10 h-10 w-7" color="#E8C46A" />
                <Film src="/photos/coffee.jpg" alt="Coffee on a table" className="h-28 w-full sm:h-36" />
                <p className="text-center font-hand text-lg">slow hours</p>
              </div>
            </div>
            <p className="mt-3 font-hand text-2xl">a little bit of everything.</p>
          </div>
          <div className="page right p-4 sm:p-6">
            <p className="font-hand text-4xl text-sea">Chapter 25</p>
            <div className="relative mt-3">
              <PaperClip className="absolute -right-1 -top-5 z-10 h-12 w-8" />
              <Film src="/photos/sunrise.jpg" alt="A pale sunrise" className="h-36 w-full sm:h-44" />
            </div>
            <p className="mt-3 font-hand text-2xl leading-tight text-sea">
              Not one portrait. The pile of things this year is made of.
            </p>
            <p className="font-hand text-2xl">{dateLabel}</p>
          </div>
        </div>
        <figure className="relative mx-auto w-40 rotate-3 bg-white p-2 pb-8 shadow-photo lg:w-full">
          <Tape className="-top-3 right-3 -rotate-12" />
          <Film src="/photos/camera.jpg" alt="A camera" className="h-36 w-full" />
          <figcaption className="absolute inset-x-0 bottom-1 text-center font-hand text-lg">{dateLabel}</figcaption>
        </figure>
      </div>
    </section>
  );
}
