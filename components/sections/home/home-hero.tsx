"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { HeroContent } from "@/types/content";
import { Button } from "@/components/ui/button";

type HomeHeroProps = {
  hero: HeroContent;
};

export function HomeHero({ hero }: HomeHeroProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 450], [0, 90]);

  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden pt-36">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <Image
          src={hero.backgroundImage}
          alt="Máquina agrícola em operação no campo"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(255,184,0,0.32),transparent_36%),linear-gradient(120deg,rgba(4,10,20,0.88)_20%,rgba(4,10,20,0.56)_48%,rgba(3,8,16,0.84)_92%)]" />

      <div className="relative mx-auto flex h-full w-full max-w-[1220px] flex-col justify-between px-4 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]"
          >
            {hero.kicker}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="mt-6 text-balance font-heading text-4xl leading-[1.02] text-white sm:text-6xl lg:text-7xl"
          >
            {hero.title}
            <span className="block text-[var(--accent)]">{hero.highlightedText}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          href="#categorias"
          className="mt-16 inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-white"
        >
          <span className="h-[1px] w-14 bg-white/50" />
          role para explorar
        </motion.a>
      </div>
    </section>
  );
}

