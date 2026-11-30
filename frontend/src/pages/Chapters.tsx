import type { Chapter, HomeData } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Loading, PageIntro } from "../components";

export default function Chapters() {
  usePageTitle("Yearly archive");
  const home = useFetch<HomeData>("/api/public/home");
  const chapters = useFetch<Chapter[]>("/api/public/chapters");
  if (home.loading || chapters.loading) return <Loading />;
  if (home.error || chapters.error || !chapters.data || !home.data) {
    return <ErrorNote message={home.error || chapters.error || "The archive could not be opened."} />;
  }
  return (
    <div>
      <PageIntro kicker="one birthday, one chapter" title="A shelf for the years.">
        Chapter {home.data.settings.chapterNumber} is open. The next ones are here so this can become a life archive, not a single birthday page.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3 md:px-8">
        {chapters.data.map((chapter) => (
          <article key={chapter.id} className={`relative min-h-72 p-6 shadow-photo ${chapter.status === "ACTIVE" ? "bg-white" : "bg-sand"}`}>
            {chapter.status !== "ACTIVE" && <div className="absolute left-8 right-8 top-16 h-8 -rotate-2 bg-tape/70" />}
            <p className="font-hand text-3xl text-sea">{chapter.spanLabel}</p>
            <h2 className="mt-6 font-serif text-5xl">{chapter.title}</h2>
            <p className="mt-4 text-sm leading-relaxed">{chapter.summary}</p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em]">{chapter.status === "ACTIVE" ? "Open on the desk" : "Waiting for its birthday"}</p>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-12 max-w-3xl px-5 md:px-8">
        <h2 className="font-serif text-4xl">This chapter, in numbers</h2>
        <dl className="mt-4 space-y-2">
          {home.data.numbers.map((row) => (
            <div key={row.key} className="flex justify-between border-b border-dotted border-ink/20 py-2">
              <dt>{row.label}</dt>
              <dd className="font-hand text-3xl text-sea">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
