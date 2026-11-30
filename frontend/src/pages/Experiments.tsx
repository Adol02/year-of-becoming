import type { Experiment } from "../lib";
import { LABEL } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Loading, PageIntro } from "../components";

export default function Experiments() {
  usePageTitle("Experiments");
  const { data, error, loading } = useFetch<Experiment[]>("/api/public/experiments");
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The experiments could not be opened."} />;
  return (
    <div>
      <PageIntro kicker="a founder's notebook, still mostly blank" title="Ideas that might become something.">
        Money, if there is any, stays in the desk. What is public is the curiosity, the stage, and what I want to do next.
      </PageIntro>
      <div className="mx-auto max-w-4xl space-y-8 px-5 md:px-8">
        {data.map((item, index) => (
          <article key={item.id} className="bg-[#fffdf8] p-6 shadow-photo md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-hand text-2xl text-mute">0{index + 1}</p>
              <p className="border border-sea px-2 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-sea">{LABEL[item.stage] || item.stage}</p>
            </div>
            <h2 className="mt-2 font-serif text-4xl">{item.title}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Note label="Why I am interested" text={item.why} />
              <Note label="Research notes" text={item.researchNotes} />
              <Note label="What it is costing, in words" text={item.investmentNote} />
              <Note label="Lessons" text={item.lessons} />
            </div>
            <p className="mt-4 font-hand text-2xl text-sea">Next: {item.nextSteps}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Note({ label, text }: { label: string; text: string | null }) {
  return (
    <div>
      <h3 className="font-hand text-2xl text-sea">{label}</h3>
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}
