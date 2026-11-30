import type { NowCard } from "../lib";
import { prettyDate } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Loading, PageIntro, Reveal } from "../components";

export default function Now() {
  usePageTitle("Currently");
  const { data, error, loading } = useFetch<NowCard[]>("/api/public/now");
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "This page could not be opened."} />;
  const latest = data.map((card) => card.updatedOn).filter(Boolean).sort().at(-1);
  return (
    <div>
      <PageIntro kicker="a now page, meant to be rewritten" title="Currently, in my little world.">
        Last updated {prettyDate(latest) || "not yet"}.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-2 md:px-8">
        {data.map((card) => (
          <Reveal key={card.id}>
            <article className="h-full bg-white p-6 shadow-photo">
              <p className="font-hand text-3xl text-sea">{card.label}</p>
              <h2 className="mt-1 font-serif text-3xl leading-tight">{card.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{card.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
