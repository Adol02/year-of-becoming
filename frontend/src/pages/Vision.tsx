import { useMemo, useState } from "react";
import type { VisionCard } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Film, Loading, PageIntro } from "../components";

export default function Vision() {
  usePageTitle("Vision Board");
  const { data, error, loading } = useFetch<VisionCard[]>("/api/public/vision");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = useMemo(() => ["All", ...Array.from(new Set((data || []).map((card) => card.category)))], [data]);
  const cards = (data || []).filter((card) => {
    const matchesCategory = category === "All" || card.category === category;
    const haystack = `${card.title} ${card.description || ""} ${card.category}`.toLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLowerCase());
  });
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The vision board could not be opened."} />;
  return (
    <div>
      <PageIntro kicker="a board, not a plan in a spreadsheet" title="The life I'm dreaming of.">
        Career, money, a business of my own, a body I look after, creative skills, and days worth remembering.
      </PageIntro>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-3 py-1 text-sm ${category === item ? "bg-ink text-paper" : "bg-sand"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the board"
          aria-label="Search the vision board"
          className="line-input max-w-sm"
        />
      </div>
      <div className="mx-auto mt-8 max-w-6xl columns-1 gap-5 px-5 sm:columns-2 lg:columns-3 md:px-8">
        {cards.map((card, index) => (
          <article key={card.id} className="mb-5 break-inside-avoid bg-white p-3 pb-5 shadow-photo transition duration-300 hover:-translate-y-1">
            <Film src={card.imageUrl} alt="" className={`w-full ${index % 3 === 0 ? "h-72" : "h-52"}`} />
            <p className="mt-3 font-hand text-2xl text-sea">{card.category}</p>
            <h2 className="font-serif text-3xl leading-tight">{card.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-mute">{card.description}</p>
          </article>
        ))}
      </div>
      {cards.length === 0 && <p className="py-12 text-center font-hand text-3xl">Nothing pinned under that search.</p>}
    </div>
  );
}
