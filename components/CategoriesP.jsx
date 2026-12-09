"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import Img from "@/components/ui/Img";
import { categories, categoryCoverImages } from "@/lib/products";

const HERO_IMAGE = "/all_products_2.png";
const MOLECULE_IMAGE = "/images/molecule.png";

const PER_SET = 3; // cards shown at a time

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
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[620px]">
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

      <Molecule className="-left-4 top-[16%] w-[15%]" delay={0.5} rotate={-10} />
      <Molecule className="right-[2%] top-[4%] w-[12%]" delay={1.2} rotate={12} blur={0.5} />
    </div>
  );
}

export default function CategoriesP() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = featured.length;

  // the set of cards that contains the active one
  const start = Math.floor(active / PER_SET) * PER_SET;
  // always exactly PER_SET cards: wrap around to the first ones if the last set is short
  const visible = Array.from({ length: Math.min(PER_SET, total) }, (_, k) => featured[(start + k) % total]);

  const go = (d) => setActive((a) => (a + d + total) % total);

  useEffect(() => {
    if (paused || total === 0) return;
    const t = setInterval(() => setActive((a) => (a + 1) % total), 5000);
    return () => clearInterval(t);
  }, [paused, total]);

  if (total === 0) return null;

  return (
    <section id="categories" className="relative isolate overflow-hidden bg-white">
      {/* corner floating molecules */}
      <Molecule className="-right-8 -top-6 w-[170px] sm:w-[230px] lg:w-[300px]" delay={0} rotate={8} />
      <Molecule className="-left-10 top-[52%] hidden w-[130px] lg:block" delay={1} rotate={-20} blur={1.5} opacity={0.85} flip />
      <Molecule className="-bottom-8 -right-6 hidden w-[200px] lg:block" delay={2} rotate={160} blur={1} opacity={0.8} />

      <div className="relative mx-auto max-w-[1840px] px-[5%] pb-12 pt-10 lg:px-[5.5%] lg:pt-[3%]">
        {/* ---------- Top: heading ---------- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-4 py-2 text-[13px] font-medium text-[#1b3f8b] shadow-sm backdrop-blur">
                <FlaskConical className="h-4 w-4 text-[#c8921f]" />
                Our Categories
              </span>
              <span className="hidden h-px w-24 bg-brand-700 sm:block" />
            </div>

            <h2 className="mt-6 font-serif text-[36px] font-semibold leading-[1.1] tracking-tight text-[#0f2a5c] sm:text-[46px] lg:text-[clamp(34px,3.4vw,56px)]">
              <span className="block lg:whitespace-nowrap">Pigments, Dyes &amp; Chemical Powders</span>
              <em className="block font-medium italic text-[#c8921f] lg:whitespace-nowrap">for Every Industry</em>
            </h2>
          </div>

          <div className="lg:pb-2">
            {/* <p className="max-w-[560px] text-[16px] leading-relaxed text-[#5b6b85] lg:text-[17px]">
              From rutile titanium dioxide and carbon black to oxides, solvent dyes and cationic dyes – explore all {categories.length} product categories, supplied from New Delhi since 2004.
            </p> */}

            <div className="mt-6 flex w-full items-center justify-end gap-5">
              <span className="hidden h-px flex-1 bg-[#d6b86b]/80 md:block" />
              <motion.div whileHover={{ scale: 1.04 }} className="shrink-0">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-4 rounded-full border border-[#d3b76e] bg-[#0a2e6e] py-2 pl-7 pr-2 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(30,80,180,0.28)] transition-colors hover:bg-[#123f91] mb-12"
                >
                  Explore All Categories
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0a2e6e]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ---------- Bottom: image (left) + cards (right) ---------- */}
        <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[36%_1fr] lg:gap-12 xl:gap-16">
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
            <div className="flex items-center gap-3">
              <button
                aria-label="Previous category"
                onClick={() => go(-1)}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex min-w-0 flex-1 items-stretch gap-4 overflow-x-auto py-3 [scrollbar-width:none] lg:overflow-visible">
                {visible.map((c, index) => {
                  const i = (start + index) % total;
                  const isActive = i === active;
                  return (
                    <motion.button
                      key={c.slug}
                      layout
                      onClick={() => (isActive ? router.push(c.href) : setActive(i))}
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                      className={`group relative flex w-[260px] shrink-0 flex-col overflow-hidden rounded-[28px] bg-white text-left lg:w-auto lg:min-w-0 lg:flex-1 ${
                        isActive
                          ? "shadow-[0_26px_50px_-16px_rgba(30,80,180,0.65)] ring-2 ring-[#d6b65f]"
                          : "border border-[#dbe6f5] shadow-[0_16px_32px_-18px_rgba(30,80,180,0.55)]"
                      }`}
                    >
                      {/* Image: same square frame on every card */}
                      <div className="relative aspect-square w-full bg-[#0a2a63]">
                        <Img
                          src={c.img}
                          alt={c.name}
                          className="absolute inset-0 h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
                        />

                        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-brand-600 px-3 py-1 text-[12px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors ${
                            isActive
                              ? "bg-brand-600"
                              : "border border-white/40 bg-brand-900 backdrop-blur-md group-hover:bg-white group-hover:text-[#0a2e6e]"
                          }`}
                        >
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      </div>

                      {/* Caption: fixed height so every card is identical */}
                      <div className="flex h-[110px] flex-col justify-center bg-gradient-to-b from-[#0f3d92] to-[#0a2a63] px-5">
                        <div className={`mb-2 h-[2px] w-10 rounded-full ${isActive ? "bg-[#e6c778]" : "bg-[#d6b86b]/70"}`} />
                        <p className="font-serif text-[21px] font-semibold leading-[1.1] text-white">
                          {c.name}
                        </p>
                        <p className="mt-1.5 line-clamp-1 text-[13.5px] leading-snug text-white/75">
                          {c.desc}
                        </p>
                      </div>
                    </motion.button>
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

            <div className="mx-auto mt-4 h-[5px] w-[110px] overflow-hidden rounded-full bg-[#0a2e6e]/15">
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