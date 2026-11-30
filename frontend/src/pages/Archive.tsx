import { useMemo, useState } from "react";
import type { Photo } from "../lib";
import { LABEL, MONTHS, prettyDate } from "../lib";
import { useFetch, usePageTitle } from "../hooks";
import { ErrorNote, Film, Lightbox, Loading, PageIntro, Tape } from "../components";
import { PHOTO_CATS } from "../lib";

export default function Archive() {
  usePageTitle("Memories");
  const { data, error, loading } = useFetch<Photo[]>("/api/public/photos");
  const [year, setYear] = useState("All");
  const [month, setMonth] = useState("All");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<number | null>(null);
  const photos = data || [];
  const years = useMemo(() => ["All", ...Array.from(new Set(photos.map((photo) => String(photo.year || "")).filter(Boolean)))], [photos]);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorNote message={error || "The archive could not be opened."} />;
  const visible = photos.filter((photo) => {
    const matchesYear = year === "All" || String(photo.year) === year;
    const matchesMonth = month === "All" || String(photo.month) === month;
    const matchesCategory = category === "All" || photo.category === category;
    const haystack = `${photo.caption || ""} ${photo.category}`.toLowerCase();
    return matchesYear && matchesMonth && matchesCategory && haystack.includes(query.trim().toLowerCase());
  });
  return (
    <div>
      <PageIntro kicker="little moments, big memories" title="Little moments, big memories.">
        These frames are stand-ins. When the real photographs are ready, they can be pinned here from the desk.
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-3 md:grid-cols-4">
          <Select label="Year" value={year} onChange={setYear} options={years} />
          <Select label="Month" value={month} onChange={setMonth} options={["All", ...MONTHS.map((_, item) => String(item + 1))]} names={["All", ...MONTHS]} />
          <Select label="Category" value={category} onChange={setCategory} options={["All", ...PHOTO_CATS]} names={["All", ...PHOTO_CATS.map((item) => LABEL[item])]} />
          <label className="block text-sm">
            Search
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="line-input" aria-label="Search photographs" />
          </label>
        </div>
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((photo, photoIndex) => (
            <button
              key={photo.id}
              type="button"
              className={`relative mb-5 inline-block w-full bg-white p-2 pb-8 text-left shadow-photo ${photoIndex % 2 ? "rotate-1" : "-rotate-1"}`}
              onClick={() => setIndex(photoIndex)}
            >
              <Tape className="-top-2 left-4 -rotate-6" />
              <Film src={photo.imageUrl} alt={photo.caption || "Photograph"} className={`w-full ${photoIndex % 3 === 0 ? "h-72" : "h-52"}`} />
              <span className="mt-2 block text-center font-hand text-xl">{photo.caption}</span>
              <span className="block text-center text-xs uppercase tracking-[0.14em] text-mute">
                {LABEL[photo.category]} · {prettyDate(photo.takenOn)}
              </span>
            </button>
          ))}
        </div>
        {visible.length === 0 && <p className="py-10 text-center font-hand text-3xl">No photographs in this filter.</p>}
      </div>
      {index != null && (
        <Lightbox
          photos={visible.map((photo) => ({ src: photo.imageUrl, alt: photo.caption || "Photograph", caption: `${photo.caption || ""} ${prettyDate(photo.takenOn)}` }))}
          index={index}
          onClose={() => setIndex(null)}
          onIndex={setIndex}
        />
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  names,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  names?: string[];
}) {
  return (
    <label className="block text-sm">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="line-input bg-transparent">
        {options.map((option, index) => (
          <option key={option} value={option}>{names ? names[index] : option}</option>
        ))}
      </select>
    </label>
  );
}
