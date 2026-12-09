"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import QuoteModal from "@/components/ui/QuoteModal"; // adjust path if needed

export default function Hero() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[560px] overflow-hidden pt-[84px] lg:h-[700px]"
    >
      {/* Background video (file lives in /public) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero_2.png"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src="/Titanium_Dioxide_Complete_Video.mp4" type="video/mp4" />
      </video>

      {/* Soft overlay so the text stays readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(234,245,255,.92) 0%, rgba(234,245,255,.7) 40%, rgba(234,245,255,0) 75%)",
        }}
      />

      {/* Copy */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-[6%] pb-24 pt-8 lg:px-[5.5%] lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[560px] lg:w-[44%] lg:max-w-none"
        >
          <h1 className="mb-8 font-serif text-[34px] font-semibold leading-[1.1] text-brand-900 sm:text-[54px] lg:text-[clamp(40px,3.7vw,52px)]">
            Titanium Dioxide Supplier in India
            <br />
            <span className="text-brand-700">Powering a Cleaner Tomorrow</span>
          </h1>

          {/* <p className="mb-12 mt-6 max-w-[470px] text-[18px] leading-[1.6] text-brand-900/90">
            Rutile and anatase TiO₂ from Ti-Pure, Kronos, Tronox, Venator, KMML,
            LB Group and more. Over 50 grades with prices listed, packed in 25 kg
            bags and shipped by road to every state.
          </p> */}

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="btn-primary !rounded-full !px-8 !py-4 !text-[17px]"
            >
              Explore Our Products <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="btn-primary bg-brand-800 !rounded-full !px-8 !py-4 !text-[17px]"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  );
}