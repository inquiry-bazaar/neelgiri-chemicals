"use client";

import { useRef, useState, useEffect, useCallback } from "react";

const BRANDS = [
  { name: "Ti-Pure", logo: "https://www.chemours.com/en/-/media/images/corporate/chemours-logo.svg" }, // Chemours (owner of Ti-Pure)
  { name: "Kronos", logo: "https://www.kronosww.com/wp-content/themes/kronosto2/dist/images/kronos-masterlogo-tm.svg" },
  { name: "Tronox", logo: "https://www.tronox.com/wp-content/themes/tronox/assets/images/tronox-logo-color.svg" },
  { name: "Venator", logo: "https://www.venatorcorp.com/~/media/Images/V/Venator/logo/venator-logo.svg?iar=0" },
  { name: "KMML KEMOX", logo: "https://www.kmml.com/themes/user/images/kmml-logo.png" },
  { name: "LB Group", logo: "https://www.lomonbillions.global/wp-content/themes/lomon2020/png/lb-group.png" },
  { name: "Yibin Tianyuan", logo: "" }, // No clean public logo URL found
  { name: "Jinhai", logo: "" },
  { name: "Shandong Dawn", logo: "" },
  { name: "Boom", logo: "" },
  { name: "Tikon", logo: "" },
];

const SPEED = 40; // px per second
const RESUME_DELAY = 1500; // ms to wait after manual interaction

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function BrandCard({ name, logo }) {
  const [failed, setFailed] = useState(false);
  const showImage = logo && !failed;

  return (
    <div className="group relative shrink-0 w-40 sm:w-48 overflow-hidden rounded-2xl border border-sky-100/70 bg-gradient-to-b from-sky-100 to-sky-200/80 p-5 pb-6 flex flex-col items-center gap-3 shadow-lg shadow-blue-900/15 transition duration-300 hover:-translate-y-1.5 hover:from-sky-100 hover:to-cyan-200 hover:shadow-xl hover:shadow-blue-700/30">
      {/* blue accent bar along the bottom edge */}
      <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 opacity-50 group-hover:opacity-100 transition" />

      <div className="h-16 w-full flex items-center justify-center">
        {showImage ? (
          <img
            src={logo}
            alt={`${name} logo`}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
            className="max-h-16 max-w-full object-contain mix-blend-multiply"
          />
        ) : (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-sky-50 font-semibold tracking-wide flex items-center justify-center ring-4 ring-sky-300/70 shadow-md shadow-blue-700/30">
            {initials(name)}
          </div>
        )}
      </div>
      <span className="text-sm font-semibold text-blue-950 text-center">
        {name}
      </span>
    </div>
  );
}

export default function Carousel({ brands = BRANDS }) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const resumeTimer = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Three copies so we can loop seamlessly in both directions.
  const copies = [0, 1, 2];

  const setWidth = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / 3 : 0;
  };

  // Keep scroll position inside the middle copy.
  const wrap = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const w = setWidth();
    if (!w) return;
    if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
    else if (el.scrollLeft < 1) el.scrollLeft += w;
    posRef.current = el.scrollLeft;
  }, []);

  const pause = useCallback((resumeAfter = RESUME_DELAY) => {
    pausedRef.current = true;
    clearTimeout(resumeTimer.current);
    if (resumeAfter != null) {
      resumeTimer.current = setTimeout(() => {
        const el = trackRef.current;
        if (el) posRef.current = el.scrollLeft;
        pausedRef.current = false;
      }, resumeAfter);
    }
  }, []);

  // Start in the middle copy, then run the auto-scroll loop.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    el.scrollLeft = setWidth();
    posRef.current = el.scrollLeft;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;

      if (!pausedRef.current) {
        posRef.current += SPEED * dt;
        const w = setWidth();
        if (w && posRef.current >= w * 2) posRef.current -= w;
        el.scrollLeft = posRef.current;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer.current);
    };
  }, []);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    pause();
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-y border-sky-400/50 py-14">
      {/* faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ backgroundSize: "22px 22px" }}
      />
      {/* colour glows for depth */}
      <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-96 rounded-full bg-cyan-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-10 h-72 w-96 rounded-full bg-indigo-400/40 blur-3xl" />

      <div className="relative mx-auto max-w-full px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-900">
              Trusted partners
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-blue-950">
              Brands we supply
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollByCard(-1)}
              aria-label="Previous brands"
              className="h-10 w-10 rounded-full bg-blue-700 text-sky-50 shadow-md shadow-blue-900/30 hover:bg-blue-800 hover:-translate-y-0.5 transition"
            >
              &#8592;
            </button>
            <button
              onClick={() => scrollByCard(1)}
              aria-label="Next brands"
              className="h-10 w-10 rounded-full bg-blue-700 text-sky-50 shadow-md shadow-blue-900/30 hover:bg-blue-800 hover:-translate-y-0.5 transition"
            >
              &#8594;
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={wrap}
          onMouseEnter={() => {
            setHovered(true);
            pause(null); // stay paused while hovering
          }}
          onMouseLeave={() => {
            setHovered(false);
            pause(300);
          }}
          onTouchStart={() => pause(null)}
          onTouchEnd={() => pause()}
          onWheel={() => pause()}
          onFocus={() => pause(null)}
          onBlur={() => pause(300)}
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
          className={`flex gap-4 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            hovered ? "cursor-grab" : ""
          }`}
        >
          {copies.map((c) =>
            brands.map((b) => (
              <div key={`${c}-${b.name}`} aria-hidden={c !== 1}>
                <BrandCard {...b} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}