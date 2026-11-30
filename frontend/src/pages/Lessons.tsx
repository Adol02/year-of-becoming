import type { Lesson } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Loading, PageIntro } from "../components";

export default function Lessons() {
  usePageTitle("Lessons");
  const { data, error, loading } = useFetch<Lesson[]>("/api/public/lessons");
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The lessons could not be opened."} />;
  return (
    <div>
      <PageIntro kicker="written in pencil, on purpose" title="Things life is teaching me.">
        A few are already true. The rest are blank lines with numbers, waiting.
      </PageIntro>
      <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
        {data.map((lesson, index) => (
          <article
            key={lesson.id}
            className={`bg-[#fffdf8] p-5 shadow-photo ${index % 4 === 1 ? "rotate-1" : index % 4 === 2 ? "-rotate-1" : ""}`}
          >
            <p className="font-hand text-4xl text-sea">{String(lesson.position).padStart(2, "0")}</p>
            <p className={`mt-2 text-lg leading-snug ${lesson.body.includes("not written") ? "lined text-mute" : "font-serif text-2xl"}`}>
              {lesson.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
