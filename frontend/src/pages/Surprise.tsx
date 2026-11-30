import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFetch, usePageTitle } from "../hooks";
import { Film, Loading, PaperClip, Tape } from "../components";

type SurpriseData = {
  heading: string;
  body: string;
  signoff: string;
  ownerName: string;
  annotationDate: string;
  photos: { id: number; imageUrl: string; caption: string | null }[];
};

export default function Surprise() {
  usePageTitle("A small surprise");
  const { data, error, loading } = useFetch<SurpriseData>("/api/public/surprise");
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);
  if (loading) return <Loading label="Opening a quiet page…" />;
  if (error || !data) return <p className="px-6 py-20 text-center font-hand text-3xl">{error || "This page is hiding."}</p>;
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8">
      <p className="font-hand text-3xl text-sea">{data.annotationDate}</p>
      <h1 className="mt-3 font-serif text-5xl font-medium md:text-7xl">{data.heading}</h1>
      {(data.body || "").split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 20)} className="mx-auto mt-4 max-w-xl text-base leading-relaxed">
          {paragraph}
        </p>
      ))}
      <p className="mt-6 font-hand text-3xl text-sea">{data.signoff}</p>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {data.photos.map((photo, index) => (
          <figure key={photo.id} className={`relative bg-white p-2 pb-6 shadow-photo float-slow ${index % 2 ? "rotate-2" : "-rotate-2"}`} style={{ animationDelay: `${index * 0.2}s` }}>
            {index % 2 === 0 ? <Tape className="-top-2 left-3" /> : <PaperClip className="absolute -right-1 -top-4 h-10 w-7" />}
            <Film src={photo.imageUrl} alt={photo.caption || ""} className="h-32 w-full" />
          </figure>
        ))}
      </div>
      <Link to="/" className="mt-12 inline-block font-hand text-3xl text-sea">Walk into the chapter</Link>
    </div>
  );
}
