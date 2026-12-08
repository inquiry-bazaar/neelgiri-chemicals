"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  ChevronRight,
  CircleDot,
  Cog,
  FlaskConical,
  Layers,
  Network,
  Route,
  Sprout,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Img from "@/components/ui/Img";
import { categories, categoryCoverImages } from "@/lib/products";


const GOLD = "#d8b568";
const WHITE = "#ffffff";

const ICONS = {
  atom: Atom,
  road: Route,
  circles: CircleDot,
  network: Network,
  layers: Layers,
  flask: FlaskConical,
  sprout: Sprout,
  cog: Cog,
};

/* "Road Marking Paint" → ["Road Marking", "Paint"]; single words keep line 2 empty */
const splitLabel = (label) => {
  const i = label.lastIndexOf(" ");
  return i === -1 ? [label, ""] : [label.slice(0, i), label.slice(i + 1)];
};

const cats = categories.map((c) => ({
  id: c.id,
  lines: splitLabel(c.label),
  desc: c.tagline,
  icon: ICONS[c.icon] ?? FlaskConical,
  img: categoryCoverImages(c.id),
}));

const STEP_PX = 60; // drag distance needed to advance ONE card (one card per drag)
const DRAG_THRESHOLD = 6; // px of movement before a press counts as a drag

// Info panel height under the image (px)
const FOOTER = 96;
const FOOTER_ACTIVE = 132;

// 3 visible cards; the big featured (active) card sits on the LEFT.
// Card height = square image area (same as card width) + info panel.
// Any further categories wait off-stage (invisible) and rotate in as the slider moves.
const ACTIVE_POS = 0;
const slots = [
  { left: 0,     w: 38,   zi: 3, o: 1 },
  { left: 38.8,  w: 30.2, zi: 2, o: 1 },
  { left: 69.8,  w: 30.2, zi: 1, o: 1 },
  { left: 100.8, w: 30.2, zi: 0, o: 0 },
];


function Molecule({ className = "", flip = false }) {
  const nodes = [
    [40, 40, 16],
    [120, 80, 22],
    [190, 36, 14],
    [250, 100, 26],
    [330, 60, 18],
    [380, 140, 12],
  ];
  return (
    <svg
      viewBox="0 0 420 180"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mol" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#bcdcf5" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5aa3d9" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <g stroke="#8fbbe0" strokeWidth="5" strokeLinecap="round" opacity="0.8">
        {nodes.slice(0, -1).map((a, i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={nodes[i + 1][0]} y2={nodes[i + 1][1]} />
        ))}
      </g>
      {nodes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="url(#mol)" />
      ))}
    </svg>
  );
}


function CatCard({ c, active = false }) {
  const Icon = c.icon;
  const title = c.lines.join(" ").trim();

  return (
    <Link
      href={`/products?category=${c.id}`}
      aria-label={title}
      draggable={false}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-[24px] border transition-all duration-500 ${
        active
          ? "border-[#0e3a5d] bg-[#0e3a5d] shadow-[0_28px_50px_-22px_rgba(14,58,93,0.65)]"
          : "border-[#bcd8f0] bg-gradient-to-b from-[#e8f4fd] to-white shadow-[0_18px_36px_-20px_rgba(14,58,93,0.5)] hover:border-[#d8b568] hover:shadow-[0_28px_48px_-20px_rgba(14,58,93,0.65)]"
      }`}
    >
      {/* Whole image: nothing cropped or covered */}
      <div className={`relative aspect-square w-full shrink-0 ${active ? "bg-white" : "p-2.5"}`}>
        <div
          className={`relative h-full w-full overflow-hidden bg-white ${
            active ? "" : "rounded-[18px] shadow-[inset_0_0_0_1px_rgba(14,58,93,0.08)]"
          }`}
        >
          <Img
            src={c.img}
            alt={title}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-contain transition-transform duration-500 ${
              active ? "" : "scale-[0.96] group-hover:scale-100"
            }`}
          />
        </div>
      </div>

      {/* Info panel below the image */}
      <div
        className={`relative flex min-h-0 flex-1 flex-col justify-center px-3.5 py-3 ${
          active ? "" : "bg-gradient-to-r from-[#0e3a5d] to-[#1a68a0]"
        }`}
      >
        {/* gold accent line that grows on hover */}
        {!active && (
          <span className="absolute left-0 top-0 h-[3px] w-1/4 bg-[#d8b568] transition-all duration-500 group-hover:w-full" />
        )}

        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              active ? "text-[#0e3a5d]" : "border border-white/25 bg-white/10 text-[#f0d28a]"
            }`}
            style={active ? { background: GOLD } : undefined}
          >
            <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </span>

          <div className="min-w-0 flex-1">
            <p
              className={`break-words font-semibold leading-[1.2] text-white ${
                active ? "text-[16px]" : "text-[14.5px]"
              }`}
            >
              {title}
            </p>
            {!active && (
              <p className="mt-1 truncate text-[12px] text-white/70">{c.desc}</p>
            )}
          </div>

          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${
              active
                ? "bg-white text-[#1a68a0]"
                : "bg-white/15 text-white group-hover:bg-[#d8b568] group-hover:text-[#0e3a5d]"
            }`}
          >
            <ArrowRight className="h-[17px] w-[17px]" strokeWidth={1.8} />
          </span>
        </div>

        {/* Description only on the featured card */}
        {active && (
          <p className="mt-2 line-clamp-2 border-t border-white/15 pt-2 text-[12.5px] leading-[1.5] text-white/80">
            {c.desc}
          </p>
        )}
      </div>
    </Link>
  );
}


export default function Categories() {
  const n = cats.length;
  const [active, setActive] = useState(0); // first category starts as the big main card
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  // measure the slider so each card's height can follow its width
  const stageRef = useRef(null);
  const [stageW, setStageW] = useState(1100);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w > 0) setStageW(w); // width is 0 while hidden on mobile
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardHeight = (slot) =>
    Math.round((stageW * slots[slot].w) / 100) +
    (slot === ACTIVE_POS ? FOOTER_ACTIVE : FOOTER);
  const stageH = cardHeight(ACTIVE_POS);

  // drag state lives in a ref so pointer-move doesn't re-render on every pixel
  const drag = useRef({ down: false, moved: false, stepped: false, x: 0 });

  const go = (d) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => clearInterval(t);
  }, [paused, n]);

  /* ---------- drag handlers (desktop stage) ---------- */
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { down: true, moved: false, stepped: false, x: e.clientX };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;

    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    // drag left → next card, drag right → previous card.
    // Exactly ONE card per drag gesture, so fast drags can never skip cards.
    // The user must release and drag again to advance further.
    if (d.moved && !d.stepped && Math.abs(dx) >= STEP_PX) {
      d.stepped = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  const endDrag = () => {
    drag.current.down = false;
    setDragging(false);
    // keep `moved` true until after the trailing click event has fired
    setTimeout(() => {
      drag.current.moved = false;
    }, 0);
  };

  return (
    <section
      id="categories"
      className="relative overflow-hidden py-12 lg:py-14"
      style={{ background: WHITE }}
    >
      {/* soft background shapes (lightened so the page reads as white) */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, #e1effb 0%, rgba(225,239,251,0) 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-52 right-0 h-[420px] w-[620px] rounded-[50%] opacity-60 blur-2xl"
        style={{ background: "radial-gradient(ellipse, #d6eafa 0%, rgba(214,234,250,0) 70%)" }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[320px] w-[520px] rounded-[50%] opacity-50 blur-2xl"
        style={{ background: "radial-gradient(ellipse, #ecf5fd 0%, rgba(236,245,253,0) 70%)" }}
      />
      <Molecule className="pointer-events-none absolute -top-2 right-[-30px] hidden w-[420px] opacity-50 lg:block" flip />
      <Molecule className="pointer-events-none absolute -bottom-4 -left-16 hidden w-[300px] opacity-40 lg:block" />

      <div className="relative mx-auto grid max-w-[1760px] items-center gap-10 px-[5%] lg:grid-cols-[22%_1fr] lg:gap-4 lg:px-[2%] lg:py-[2%]">
        <Reveal direction="left" className="lg:pl-2">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-brand-100 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0e3a5d]">
            <span className="h-2 w-2 rounded-full bg-brand-700" />
            Our Categories
          </span>

          <h2
            className="mt-8 text-[38px] leading-[1.05] text-black-800 sm:text-[44px] lg:text-[clamp(30px,2.5vw,42px)] lg:mb-10"
            style={{ fontWeight: 500 }}
          >
            Diverse Solutions
            <br />
            for a Better
            <br />
            <span className="italic text-brand-700" style={{ fontWeight: 600, fontSize: "1.12em" }}>
              Tomorrow
            </span>
          </h2>

          <p className="mt-4 max-w-[320px] text-[15px] leading-[1.65] text-[#52667d]">
            From rutile titanium dioxide to road-marking materials – explore the full Guruji Colours Enterprises range across 8 product categories.
          </p>

          <Link
            href="/products"
            className="group mt-6 inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[14px] font-medium text-white shadow-[0_16px_30px_-12px_rgba(14,58,93,0.65)] transition hover:shadow-[0_20px_34px_-12px_rgba(14,58,93,0.75)] bg-brand-800"
          >
            Explore All Categories
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0e3a5d] transition group-hover:translate-x-0.5">
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
          </Link>
        </Reveal>

        {/* ---------------- slider ---------------- */}
        <Reveal direction="right" duration={0.9}>
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {/* desktop */}
            <div className="relative hidden lg:block">
              <div
                ref={stageRef}
                className={`relative select-none ${
                  dragging ? "cursor-grabbing [&_*]:!cursor-grabbing" : "cursor-grab"
                }`}
                style={{ height: stageH, width: "calc(100% - 64px)", touchAction: "pan-y" }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDragStart={(e) => e.preventDefault()} /* stops native image/link ghost-drag */
                onClickCapture={(e) => {
                  if (drag.current.moved) {
                    /* swallow the click that ends a drag */
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
              >
                {cats.map((c, i) => {
                  const pos = (i - active + ACTIVE_POS + n) % n;
                  const slot = Math.min(pos, slots.length - 1);
                  const s = slots[slot];
                  const h = cardHeight(slot);
                  const isActive = pos === ACTIVE_POS;
                  return (
                    <motion.div
                      key={c.id}
                      initial={false}
                      animate={{
                        left: `${s.left}%`,
                        width: `${s.w}%`,
                        height: h,
                        top: (stageH - h) / 2,
                        zIndex: s.zi,
                        opacity: s.o,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 22,
                        opacity: { duration: 0.35 },
                      }}
                      style={{ position: "absolute", pointerEvents: s.o ? "auto" : "none" }}
                      onClickCapture={(e) => {
                        if (!isActive) {
                          e.preventDefault();
                          setActive(i);
                        }
                      }}
                    >
                      <CatCard c={c} active={isActive} />
                    </motion.div>
                  );
                })}
              </div>

              <button
                aria-label="Next category"
                onClick={() => go(1)}
                className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#1a68a0]/15 bg-white text-[#0e3a5d] shadow-[0_12px_28px_-10px_rgba(14,58,93,0.4)] transition hover:scale-105 hover:bg-[#1a68a0] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>

              {/* dots */}
              <div className="mt-3 flex items-center justify-center gap-2.5">
                {cats.map((c, i) => (
                  <button
                    key={c.id}
                    aria-label={`Show ${c.lines.join(" ").trim()}`}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-9 bg-[#0e3a5d]" : "w-7 bg-[#cfe3f5] hover:bg-[#8fbbe0]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* mobile / tablet: swipe row */}
            <div className="-mx-[5%] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[5%] pb-4 pt-6 lg:hidden">
              {cats.map((c, i) => (
                <div key={c.id} className="w-[280px] shrink-0 snap-center">
                  <CatCard c={c} active={i === active} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}