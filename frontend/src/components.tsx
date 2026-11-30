import { useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export const PRIMARY = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Me" },
  { to: "/vision", label: "Vision Board" },
  { to: "/goals", label: "Goals" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/archive", label: "Memories" },
  { to: "/journal", label: "Journal" },
];

export const MORE = [
  { to: "/bucket", label: "Bucket list" },
  { to: "/now", label: "Currently" },
  { to: "/experiments", label: "Experiments" },
  { to: "/lessons", label: "25 lessons" },
  { to: "/future", label: "Dear future me" },
  { to: "/guestbook", label: "Guestbook" },
  { to: "/chapters", label: "Yearly archive" },
];

export function Grain() {
  const id = useId();
  return (
    <svg className="grain" aria-hidden="true">
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

export function Film({ src, alt, className = "" }: { src?: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-sand font-hand text-2xl text-mute ${className}`}>
        a photograph, soon
      </div>
    );
  }
  return <img src={src} alt={alt} className={`film object-cover ${className}`} onError={() => setFailed(true)} />;
}

export function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 h-6 w-16 bg-tape/80 shadow-sm ${className}`}
      style={{ clipPath: "polygon(4% 10%, 97% 0, 100% 82%, 0 100%)" }}
    />
  );
}

export function PaperClip({ className = "", color = "#A34B3E" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 48 78" className={className} aria-hidden="true">
      <path
        d="M24 6c-7 0-12 5-12 13v36c0 10 7 16 14 16s14-6 14-16V24c0-6-4-10-9-10s-9 4-9 10v28"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 3l3 11 11 1-8 7 3 11-9-6-9 6 3-11-8-7 11-1z" fill="none" stroke="#283C79" strokeWidth="1.4" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} fill="none" aria-hidden="true">
      <path d="M8 18c28 2 48 18 70 22" stroke="#283C79" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M68 28c8 6 14 12 16 16" stroke="#283C79" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M70 48c6-4 12-10 14-16" stroke="#283C79" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CircleWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      {children}
      <svg className="pointer-events-none absolute -inset-x-4 -inset-y-3 h-[150%] w-[120%]" viewBox="0 0 220 90" fill="none" aria-hidden="true">
        <path
          className="scribble"
          d="M18 46c8-24 46-38 92-34 44 4 86 26 88 42 2 18-34 32-82 34-52 2-104-12-110-30-4-14 10-24 24-18"
          stroke="#A34B3E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function InkButton({
  to,
  href,
  children,
  onClick,
  type = "button",
  disabled,
}: {
  to?: string;
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const className =
    "inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-center font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-paper transition hover:bg-sea disabled:cursor-not-allowed disabled:opacity-50";
  if (to) return <Link to={to} className={className}>{children}</Link>;
  if (href) return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
  return <button type={type} className={className} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function GhostButton({
  to,
  href,
  children,
  onClick,
  type = "button",
  disabled,
}: {
  to?: string;
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const className =
    "inline-flex items-center justify-center rounded-full border border-ink/80 px-5 py-3 text-center font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-50";
  if (to) return <Link to={to} className={className}>{children}</Link>;
  if (href) return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
  return <button type={type} className={className} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-3xl px-5 pb-8 pt-10 text-center md:pt-16">
      {kicker && <p className="font-hand text-3xl text-sea">{kicker}</p>}
      <h1 className="mt-2 font-serif text-[clamp(2.8rem,7vw,5.6rem)] font-medium uppercase leading-[0.9] tracking-[-0.03em]">
        {title}
      </h1>
      {children && <div className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mute">{children}</div>}
    </header>
  );
}

export function Loading({ label = "Turning the page…" }: { label?: string }) {
  return <p className="px-6 py-24 text-center font-hand text-4xl text-sea">{label}</p>;
}

export function ErrorNote({ message }: { message: string }) {
  return (
    <div className="mx-auto my-16 max-w-lg bg-white px-6 py-8 text-center shadow-photo">
      <p className="font-hand text-3xl text-wax">This page slipped.</p>
      <p className="mt-2 text-sm text-mute">{message}</p>
      <div className="mt-5">
        <InkButton to="/">Back home</InkButton>
      </div>
    </div>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function Confetti({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  if (reduce || burst === 0) return null;
  const colors = ["#283C79", "#A34B3E", "#E8C46A", "#211F23", "#F1EFEA"];
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 26 }, (_, index) => (
        <span
          key={`${burst}-${index}`}
          className="confetti-bit"
          style={{
            left: `${(index * 37) % 100}%`,
            background: colors[index % colors.length],
            animationDelay: `${(index % 7) * 0.03}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: { src: string; alt: string; caption?: string | null }[];
  index: number;
  onClose: () => void;
  onIndex: (next: number) => void;
}) {
  const photo = photos[index];
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onIndex, photos.length]);

  if (!photo) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/88 p-4" role="dialog" aria-modal="true" aria-label="Photograph">
      <button className="absolute right-5 top-5 font-hand text-3xl text-paper" onClick={onClose} type="button">
        close
      </button>
      <button className="absolute left-3 top-1/2 -translate-y-1/2 px-3 font-serif text-4xl text-paper md:left-8" type="button" onClick={() => onIndex((index - 1 + photos.length) % photos.length)} aria-label="Previous photograph">
        ‹
      </button>
      <figure className="max-h-[86vh] max-w-4xl">
        <img src={photo.src} alt={photo.alt} className="max-h-[74vh] w-full object-contain" />
        {photo.caption && <figcaption className="mt-3 text-center font-hand text-2xl text-paper">{photo.caption}</figcaption>}
      </figure>
      <button className="absolute right-3 top-1/2 -translate-y-1/2 px-3 font-serif text-4xl text-paper md:right-8" type="button" onClick={() => onIndex((index + 1) % photos.length)} aria-label="Next photograph">
        ›
      </button>
    </div>
  );
}

function MoreMenu({ open, setOpen, onNavigate }: { open: boolean; setOpen: (value: boolean) => void; onNavigate?: () => void }) {
  return (
    <div className="relative">
      <button
        type="button"
        className="font-sans text-sm text-ink/80"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        Explore
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-3 w-52 bg-white p-3 shadow-photo">
          {MORE.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block px-2 py-1.5 font-serif text-xl hover:text-sea"
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    setOpen(false);
    setMore(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sheet">
      <Grain />
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-transparent bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link to="/" className="font-sans text-[0.78rem] font-semibold tracking-[0.22em]">
            CHAPTER 25
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {PRIMARY.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `text-sm ${isActive ? "text-ink underline decoration-wax decoration-2 underline-offset-4" : "text-ink/75 hover:text-ink"}`}
              >
                {item.label}
              </NavLink>
            ))}
            <MoreMenu open={more} setOpen={setMore} />
          </nav>
          <button type="button" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            <span className="block h-px w-6 bg-ink" />
            <span className="mt-1.5 block h-px w-6 bg-ink" />
            <span className="mt-1.5 block h-px w-4 bg-ink" />
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-30 overflow-y-auto bg-paper px-6 pt-24 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {[...PRIMARY, ...MORE].map((item) => (
              <Link key={item.to} to={item.to} className="font-serif text-4xl" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      <AnimatePresence mode="wait">
        <motion.main
          id="content"
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <footer className="mx-auto mt-16 max-w-6xl px-5 pb-12 md:px-8">
        <div className="border-t border-ink/10 pt-8">
          <p className="font-serif text-2xl">Made with love, dreams, and a little bit of chaos.</p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-mute">Chapter 25 — Hareni</p>
          <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/vision">Vision Board</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/guestbook">Contact</Link>
            <Instagram />
            <Link to="/admin" className="text-mute">The desk</Link>
          </nav>
          <p className="mt-6 font-hand text-3xl text-sea">See you in Chapter 26.</p>
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-mute">
            The photographs on these pages are temporary stand-ins from Unsplash, waiting to be replaced with Hareni's own.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Instagram() {
  const [href, setHref] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/public/home")
      .then((response) => response.json())
      .then((data: { settings?: { instagramUrl?: string | null } }) => {
        const url = data.settings?.instagramUrl;
        if (url && (url.startsWith("https://") || url.startsWith("http://"))) setHref(url);
      })
      .catch(() => setHref(null));
  }, []);
  if (!href) return <span className="text-mute">Instagram</span>;
  return <a href={href} target="_blank" rel="noreferrer">Instagram</a>;
}
