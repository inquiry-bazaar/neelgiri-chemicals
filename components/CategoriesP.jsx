"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import Img from "@/components/ui/Img";
import { categories, categoryCoverImages } from "@/lib/products";

const HERO_IMAGE = "/all_products_2.png";
const MOLECULE_IMAGE = "/images/molecule.png";

const PER_SET = 3; // cards shown at a time (desktop)
const DESKTOP_QUERY = "(min-width: 1024px)";

/* Every product category, with a cover photo taken from its first product */
const featured = categories.map((c) => ({
  slug: c.id,
  name: c.label,
  desc: c.tagline,
  img: categoryCoverImages(c.id),
  href: `/products?category=${c.id}`,
}));

function Molecule({ className = "", delay = 0, blur = 0, opacity = 1, rotate = 0, flip = false }) {
  return (
    <motion.img
      src={MOLECULE_IMAGE}
      alt=""
      aria-hidden="true"
      draggable={false}
      initial={{ rotate }}
      animate={{ y: [0, -14, 0], rotate: [rotate, rotate + 4, rotate] }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none absolute select-none object-contain ${className}`}
      style={{
        filter: blur ? `blur(${blur}px)` : undefined,
        opacity,
        scaleX: flip ? -1 : 1,
      }}
    />
  );
}

function HeroArt() {
  const edgeFade =
    "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)";
  return (
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[620px]">
      {/* glass pedestal */}
      <svg viewBox="0 0 600 140" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="fp-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#bcdcf5" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <ellipse cx="300" cy="86" rx="290" ry="46" fill="url(#fp-glass)" stroke="#d6e4f7" strokeOpacity="0.9" />
        <ellipse cx="300" cy="66" rx="235" ry="36" fill="#eaf4fd" stroke="#d6e4f7" strokeOpacity="0.95" />
        <ellipse cx="300" cy="62" rx="200" ry="28" fill="#dcecf9" opacity="0.7" />
      </svg>

      {/* big circle: blurred copy fills it, sharp full photo sits on top */}
      <div className="absolute left-1/2 top-0 aspect-square w-[92%] -translate-x-1/2 overflow-hidden rounded-full bg-gradient-to-b from-[#9cc6ec] via-[#cfe4f7] to-white shadow-[0_30px_60px_-30px_rgba(30,80,180,0.5)]">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
        />
        <motion.img
          src={HERO_IMAGE}
          alt="Chemical powders, laboratory glassware and molecules"
          animate={{ scale: [1.04, 1.08, 1.04] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ WebkitMaskImage: edgeFade, maskImage: edgeFade }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_50px_rgba(255,255,255,0.7)]" />
        <div className="pointer-events-none absolute inset-0 rounded-full border-2 border-white/70" />
      </div>

      {/* orbit ring */}
      <svg viewBox="0 0 600 612" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse
          cx="300"
          cy="285"
          rx="330"
          ry="95"
          transform="rotate(-16 300 285)"
          fill="none"
          stroke="#b3c8e6"
          strokeOpacity="0.9"
          strokeWidth="2"
        />
      </svg>

      <Molecule className="-left-2 top-[16%] w-[15%] sm:-left-4" delay={0.5} rotate={-10} />
      <Molecule className="right-[2%] top-[4%] w-[12%]" delay={1.2} rotate={12} blur={0.5} />
    </div>
  );
}

/* One category card. Shared by the desktop carousel and the mobile swipe row. */
function CategoryCard({ c, index, isActive, onClick, layout = false, className = "" }) {
  return (
    <motion.button
      layout={layout}
      onClick={onClick}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={`group relative flex flex-col overflow-hidden rounded-[24px] bg-white text-left lg:rounded-[28px] ${
        isActive
          ? "shadow-[0_26px_50px_-16px_rgba(30,80,180,0.65)] ring-2 ring-[#d6b65f]"
          : "border border-[#dbe6f5] shadow-[0_16px_32px_-18px_rgba(30,80,180,0.55)]"
      } ${className}`}
    >
      {/* Image: same square frame on every card */}
      <div className="relative aspect-square w-full bg-[#0a2a63]">
        <Img
          src={c.img}
          alt={c.name}
          className="absolute inset-0 h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
        />

        <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-brand-600 px-2.5 py-1 text-[11px] font-semibold tracking-[0.15em] text-white backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:text-[12px]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors sm:right-4 sm:top-4 sm:h-10 sm:w-10 ${
            isActive
              ? "bg-brand-600"
              : "border border-white/40 bg-brand-900 backdrop-blur-md group-hover:bg-white group-hover:text-[#0a2e6e]"
          }`}
        >
          <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      </div>

      {/* Caption: fixed height so every card is identical */}
      <div className="flex h-[96px] flex-col justify-center bg-gradient-to-b from-[#0f3d92] to-[#0a2a63] px-4 sm:h-[110px] sm:px-5">
        <div className={`mb-2 h-[2px] w-10 rounded-full ${isActive ? "bg-[#e6c778]" : "bg-[#d6b86b]/70"}`} />
        <p className="line-clamp-1 font-serif text-[19px] font-semibold leading-[1.1] text-white sm:text-[21px]">
          {c.name}
        </p>
        <p className="mt-1.5 line-clamp-1 text-[13px] leading-snug text-white/75 sm:text-[13.5px]">
          {c.desc}
        </p>
      </div>
    </motion.button>
  );
}

export default function CategoriesP() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const mobileRef = useRef(null);
  const total = featured.length;

  // the set of cards that contains the active one (desktop)
  const start = Math.floor(active / PER_SET) * PER_SET;
  // always exactly PER_SET cards: wrap around to the first ones if the last set is short
  const visible = Array.from({ length: Math.min(PER_SET, total) }, (_, k) => featured[(start + k) % total]);

  const go = (d) => setActive((a) => (a + d + total) % total);

  // Autoplay only on desktop; on mobile the user swipes and `active` follows the scroll.
  useEffect(() => {
    if (paused || total === 0) return;
    const t = setInterval(() => {
      if (!window.matchMedia(DESKTOP_QUERY).matches) return;
      setActive((a) => (a + 1) % total);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, total]);

  /* ---------- mobile swipe row: keep `active` in sync with scroll ---------- */
  const onMobileScroll = () => {
    const el = mobileRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive((a) => (a === best ? a : best));
  };

  if (total === 0) return null;

  return (
    <section id="categories" className="relative isolate overflow-hidden bg-white">
      {/* corner floating molecules */}
      <Molecule className="-right-8 -top-6 w-[120px] sm:w-[230px] lg:w-[300px]" delay={0} rotate={8} />
      <Molecule className="-left-10 top-[52%] hidden w-[130px] lg:block" delay={1} rotate={-20} blur={1.5} opacity={0.85} flip />
      <Molecule className="-bottom-8 -right-6 hidden w-[200px] lg:block" delay={2} rotate={160} blur={1} opacity={0.8} />

      <div className="relative mx-auto max-w-[1840px] px-5 pb-10 pt-8 sm:px-[5%] sm:pb-12 sm:pt-10 lg:px-[5.5%] lg:pt-[3%]">
        {/* ---------- Top: heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 grid items-end gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]">
                <FlaskConical className="h-4 w-4 text-[#c8921f]" />
                Our Categories
              </span>
              <span className="hidden h-px w-24 bg-brand-700 sm:block" />
            </div>

            <h2 className="mt-5 font-serif text-[28px] font-semibold leading-[1.15] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[42px] sm:leading-[1.1] lg:text-[clamp(34px,3.4vw,56px)]">
              <span className="block lg:whitespace-nowrap">Pigments, Dyes &amp; Chemical Powders</span>
              <em className="block font-medium italic text-[#c8921f] lg:whitespace-nowrap">for Every Industry</em>
            </h2>
          </div>

          <div className="lg:pb-2">
            <div className="flex w-full items-center justify-start gap-5 sm:justify-end">
              <span className="hidden h-px flex-1 bg-[#d6b86b]/80 md:block" />
              <motion.div whileHover={{ scale: 1.04 }} className="shrink-0">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-3 rounded-full border border-[#d3b76e] bg-[#0a2e6e] py-1.5 pl-5 pr-1.5 text-[14px] font-semibold text-white shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:bg-[#123f91] sm:gap-4 sm:py-2 sm:pl-7 sm:pr-2 sm:text-[15px] lg:mb-12"
                >
                  Explore All Categories
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0a2e6e] sm:h-10 sm:w-10">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ---------- Bottom: image (left) + cards (right) ---------- */}
        <div className="mt-6 grid items-center gap-6 sm:mt-8 sm:gap-8 lg:mt-10 lg:grid-cols-[36%_1fr] lg:gap-12 xl:gap-16">
          {/* Left: circle image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <HeroArt />
          </motion.div>

          {/* Right: category cards */}
          <div
            className="relative z-10 min-w-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* desktop: 3-card carousel with arrows */}
            <div className="hidden items-center gap-3 lg:flex">
              <button
                aria-label="Previous category"
                onClick={() => go(-1)}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex min-w-0 flex-1 items-stretch gap-4 py-3">
                {visible.map((c, index) => {
                  const i = (start + index) % total;
                  const isActive = i === active;
                  return (
                    <CategoryCard
                      key={c.slug}
                      c={c}
                      index={i}
                      isActive={isActive}
                      layout
                      className="min-w-0 flex-1"
                      onClick={() => (isActive ? router.push(c.href) : setActive(i))}
                    />
                  );
                })}
              </div>

              <button
                aria-label="Next category"
                onClick={() => go(1)}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            {/* mobile / tablet: full-width swipe row of every category */}
            <div
              ref={mobileRef}
              onScroll={onMobileScroll}
              className="-mx-5 flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto px-5 pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-[5%] sm:gap-4 sm:px-[5%] lg:hidden [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
            >
              {featured.map((c, i) => (
                <CategoryCard
                  key={c.slug}
                  c={c}
                  index={i}
                  isActive={i === active}
                  className="w-[72vw] max-w-[280px] shrink-0 snap-center sm:w-[280px]"
                  onClick={() => router.push(c.href)}
                />
              ))}
            </div>

            <div className="mx-auto mt-1 h-[5px] w-[110px] overflow-hidden rounded-full bg-[#0a2e6e]/15 lg:mt-4">
              <motion.div
                className="h-full rounded-full bg-[#d4a537]"
                animate={{ width: `${((active + 1) / total) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}