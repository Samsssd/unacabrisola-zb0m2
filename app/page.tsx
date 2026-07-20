"use client";

import { motion, useScroll, useTransform, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  CreditCard,
  Package,
  Mail,
} from "lucide-react";

export default function Page() {
  const prefersReducedMotion = useReducedMotion();

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : -120]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, prefersReducedMotion ? 1 : 0]);

  const manifestoRef = useRef<HTMLDivElement>(null);
  const manifestoInView = useInView(manifestoRef, { once: true, margin: "-15%" });

  const collectionRef = useRef<HTMLDivElement>(null);
  const collectionInView = useInView(collectionRef, { once: true, margin: "-10%" });

  const processRef = useRef<HTMLDivElement>(null);
  const processInView = useInView(processRef, { once: true, margin: "-15%" });

  const buyRef = useRef<HTMLDivElement>(null);
  const buyInView = useInView(buyRef, { once: true, margin: "-15%" });

  const contactRef = useRef<HTMLDivElement>(null);
  const contactInView = useInView(contactRef, { once: true, margin: "-15%" });

  const fadeUp = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <main className="bg-[var(--canvas)] text-[var(--ink)] overflow-x-hidden">
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] px-5 sm:px-8 lg:px-14 pt-28 pb-16 flex flex-col"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          {/* Left — title 60% */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="h-px w-10 bg-[var(--copper)]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--graphite)] font-medium">
                Boutique · Reconditionné
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.8rem,7.2vw,6.6rem)] leading-[0.92] tracking-[-0.03em]">
              <motion.span
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                MacBook Pro
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[var(--copper)]"
              >
                reconditionnés,
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                prix cassés.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 max-w-md text-[var(--graphite)] text-base sm:text-lg leading-relaxed"
            >
              
              Chaque machine est unique, testée, et vendue à l&apos;unité avec sa fiche détaillée. Pas de surprise, pas de jargon — juste de vraies bonnes affaires.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="#collection"
                className="group inline-flex items-center gap-2.5 bg-[var(--ink)] text-[var(--canvas)] px-7 py-4 text-sm font-medium hover:bg-[var(--copper)] transition-colors duration-300"
              >
                Voir les machines disponibles
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#savoir-faire"
                className="text-sm font-medium text-[var(--ink)] underline underline-offset-[6px] decoration-[var(--copper)] decoration-2 hover:decoration-[var(--ink)] transition-colors"
              >
                Le reconditionnement, clairement
              </Link>
            </motion.div>
          </div>

          {/* Right — fiche type card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-[var(--bone)] border border-[var(--bone)] p-8 sm:p-10 aspect-[4/5] flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--graphite)] font-medium">
                    Fiche type
                  </span>
                  <p className="font-display text-lg mt-1 tracking-tight">MacBook Pro 14&quot;</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[var(--signal)] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" />
                  Très bon état
                </span>
              </div>

              <div className="flex flex-col items-center justify-center flex-1 -my-2">
                <span className="font-display text-[clamp(4.5rem,11vw,7.5rem)] leading-none tracking-[-0.04em] text-[var(--copper)]">
                  899
                </span>
                <span className="text-[var(--graphite)] text-sm mt-2 font-medium">euros, tout compris</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-5 border-t border-[var(--graphite)]/15">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[var(--graphite)]">Année</span>
                  <p className="font-display text-xl mt-0.5">2021</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[var(--graphite)]">RAM</span>
                  <p className="font-display text-xl mt-0.5">16 Go</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[var(--graphite)]">SSD</span>
                  <p className="font-display text-xl mt-0.5">512 Go</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center gap-4 text-[var(--graphite)] text-xs uppercase tracking-[0.2em]"
        >
          <span className="h-px w-12 bg-[var(--graphite)]/30" />
          <span>Une machine, une fiche, un prix.</span>
        </motion.div>
      </section>

      {/* ───────────────────── MANIFESTE ───────────────────── */}
      <section
        id="savoir-faire"
        ref={manifestoRef}
        className="relative px-5 sm:px-8 lg:px-14 py-32 sm:py-44 overflow-hidden"
      >
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 }}
          animate={manifestoInView ? { opacity: 0.06, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 font-display text-[28vw] sm:text-[22vw] leading-none tracking-[-0.05em] text-[var(--ink)] select-none whitespace-nowrap"
        >
          2ᵉ vie
        </motion.span>

        <div className="relative max-w-[600px] mx-auto text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate={manifestoInView ? "visible" : "hidden"}
            className="inline-block h-px w-14 bg-[var(--copper)] mb-10"
          />
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={manifestoInView ? "visible" : "hidden"}
            className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.05] tracking-[-0.02em] mb-10"
          >
            Reconditionné,<br />pas recouvert.
          </motion.h2>
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={manifestoInView ? "visible" : "hidden"}
            className="space-y-6 text-[var(--graphite)] text-base sm:text-lg leading-relaxed"
          >
            <motion.p variants={fadeUp}>
              
              Reconditionné, ça veut dire qu&apos;on prend une machine qui a déjà vécu, qu&apos;on la teste, qu&apos;on la nettoie, qu&apos;on remplace ce qui fatigue — et qu&apos;on la remet entre vos mains prête à travailler.
            </motion.p>
            <motion.p variants={fadeUp}>
              Pas de promesse vague. Chaque MacBook Pro a sa propre fiche : son état réel, ses specs exactes, son prix. Vous voyez ce que vous achetez, point par point.
            </motion.p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={manifestoInView ? "visible" : "hidden"}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[var(--ink)] font-medium"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[var(--signal)]" /> Testé
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[var(--signal)]" /> Nettoyé
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[var(--signal)]" /> Remis à neuf
            </span>
          </motion.div>
        </div>
      </section>

      {/* ───────────────────── COLLECTION ───────────────────── */}
      <section
        id="collection"
        ref={collectionRef}
        className="px-5 sm:px-8 lg:px-14 py-24 sm:py-32"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--copper)] font-medium">
              La collection
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.025em] mt-3 max-w-xl">
              Machines disponibles,<br />fiches transparentes.
            </h2>
          </div>
          <p className="text-[var(--graphite)] max-w-xs text-sm sm:text-base">
            
            Un aperçu du catalogue. Chaque fiche décrit une machine réelle — l&apos;état, les specs, le prix.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={collectionInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6"
        >
          {/* Card 1 */}
          <motion.article variants={fadeUp} className="bg-[var(--bone)] p-7 flex flex-col group">
            <div className="flex items-start justify-between mb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--graphite)]">Réf · MBP-14-21</span>
                <h3 className="font-display text-xl mt-1 tracking-tight">MacBook Pro 14&quot;</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--signal)] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" /> Très bon
              </span>
            </div>

            <div className="flex items-end justify-center my-6 flex-1">
              <span className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.04em] text-[var(--copper)]">
                899
              </span>
              <span className="text-[var(--graphite)] text-sm mb-2 ml-1">€</span>
            </div>

            <dl className="grid grid-cols-3 gap-3 pt-5 border-t border-[var(--graphite)]/15">
              <div className="flex flex-col items-center text-center gap-1">
                <Monitor className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">14&quot;</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">Écran</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <MemoryStick className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">16 Go</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">RAM</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <HardDrive className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">512</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">Go SSD</dd>
              </div>
            </dl>

            <Link
              href="#achat"
              className="mt-6 inline-flex items-center justify-between text-sm font-medium text-[var(--ink)] group/link"
            >
              Voir cette machine
              <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.article>

          {/* Card 2 — featured / ink */}
          <motion.article
            variants={fadeUp}
            className="bg-[var(--ink)] text-[var(--canvas)] p-7 flex flex-col group md:scale-[1.03] md:-my-2 shadow-[0_20px_60px_-20px_rgba(26,26,26,0.4)]"
          >
            <div className="flex items-start justify-between mb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--canvas)]/50">Réf · MBP-16-20</span>
                <h3 className="font-display text-xl mt-1 tracking-tight">MacBook Pro 16&quot;</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--signal)] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" /> Excellent
              </span>
            </div>

            <div className="flex items-end justify-center my-6 flex-1">
              <span className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.04em] text-[var(--copper)]">
                1249
              </span>
              <span className="text-[var(--canvas)]/60 text-sm mb-2 ml-1">€</span>
            </div>

            <dl className="grid grid-cols-3 gap-3 pt-5 border-t border-[var(--canvas)]/15">
              <div className="flex flex-col items-center text-center gap-1">
                <Monitor className="w-4 h-4 text-[var(--canvas)]/60" />
                <span className="font-display text-lg leading-none">16&quot;</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--canvas)]/50">Écran</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <MemoryStick className="w-4 h-4 text-[var(--canvas)]/60" />
                <span className="font-display text-lg leading-none">32 Go</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--canvas)]/50">RAM</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <HardDrive className="w-4 h-4 text-[var(--canvas)]/60" />
                <span className="font-display text-lg leading-none">1 To</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--canvas)]/50">SSD</dd>
              </div>
            </dl>

            <Link
              href="#achat"
              className="mt-6 inline-flex items-center justify-between text-sm font-medium text-[var(--canvas)] group/link"
            >
              Voir cette machine
              <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.article>

          {/* Card 3 */}
          <motion.article variants={fadeUp} className="bg-[var(--bone)] p-7 flex flex-col group">
            <div className="flex items-start justify-between mb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--graphite)]">Réf · MBP-13-19</span>
                <h3 className="font-display text-xl mt-1 tracking-tight">MacBook Pro 13&quot;</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--signal)] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" /> Bon
              </span>
            </div>

            <div className="flex items-end justify-center my-6 flex-1">
              <span className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.04em] text-[var(--copper)]">
                649
              </span>
              <span className="text-[var(--graphite)] text-sm mb-2 ml-1">€</span>
            </div>

            <dl className="grid grid-cols-3 gap-3 pt-5 border-t border-[var(--graphite)]/15">
              <div className="flex flex-col items-center text-center gap-1">
                <Monitor className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">13&quot;</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">Écran</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <MemoryStick className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">8 Go</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">RAM</dd>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <HardDrive className="w-4 h-4 text-[var(--graphite)]" />
                <span className="font-display text-lg leading-none">256</span>
                <dd className="text-[9px] uppercase tracking-[0.1em] text-[var(--graphite)]">Go SSD</dd>
              </div>
            </dl>

            <Link
              href="#achat"
              className="mt-6 inline-flex items-center justify-between text-sm font-medium text-[var(--ink)] group/link"
            >
              Voir cette machine
              <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.article>
        </motion.div>

        <p className="mt-10 text-center text-sm text-[var(--graphite)]">
          Aperçu représentatif. Le catalogue complet varie selon les arrivages.
        </p>
      </section>

      {/* ───────────────────── SAVOIR-FAIRE PROCESS ───────────────────── */}
      <section className="px-5 sm:px-8 lg:px-14 py-24 sm:py-32 bg-[var(--bone)]/40">
        <div className="max-w-4xl mx-auto">
          <div className="mb-14 sm:mb-20">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--copper)] font-medium">
              Le processus
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.025em] mt-3 max-w-xl">
              Quatre étapes,<br />rien de magique.
            </h2>
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            animate={processInView ? "visible" : "hidden"}
            className="space-y-0"
          >
            {[
              { n: "01", t: "Sélection", d: "On récupère des MacBook Pro qui méritent une seconde chance. On regarde le modèle, l'année, l'état général." },
              { n: "02", t: "Diagnostic", d: "Chaque machine passe au banc de test. Écran, clavier, batterie, ports, processeur — tout est vérifié." },
              { n: "03", t: "Remise en état", d: "On nettoie, on remplace ce qui fatigue, on réinstalle un système propre. La machine repart sur de bonnes bases." },
              { n: "04", t: "Fiche & prix", d: "On documente l'état réel, on fixe un prix juste. Vous savez exactement ce que vous achetez." },
            ].map((step, i) => (
              <motion.li
                key={step.n}
                variants={fadeUp}
                className="grid grid-cols-[auto_1fr] sm:grid-cols-[180px_1fr] gap-6 sm:gap-10 py-7 border-t border-[var(--graphite)]/20 last:border-b"
              >
                <span className="font-display text-[clamp(2.8rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-[var(--copper)]">
                  {step.n}
                </span>
                <div className="pt-1 sm:pt-3">
                  <h3 className="font-display text-xl sm:text-2xl tracking-tight mb-2">{step.t}</h3>
                  <p className="text-[var(--graphite)] text-sm sm:text-base leading-relaxed max-w-md">
                    {step.d}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ───────────────────── ACHAT ───────────────────── */}
      <section
        id="achat"
        ref={buyRef}
        className="px-5 sm:px-8 lg:px-14 py-24 sm:py-32"
      >
        <div className="mb-14 sm:mb-20">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--copper)] font-medium">
            Achat en ligne
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.025em] mt-3 max-w-xl">
            Commander,<br />simple comme ça.
          </h2>
        </div>

        {/* Three steps — vertical rhythm */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={buyInView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto"
        >
          {[
            { n: "01", Icon: ShoppingBag, t: "Sélection", d: "Vous choisissez votre machine dans la collection." },
            { n: "02", Icon: CreditCard, t: "Paiement", d: "Vous payez par carte, en ligne, de façon sécurisée." },
            { n: "03", Icon: Package, t: "Suivi", d: "On prépare, on envoie, vous suivez. Point." },
          ].map(({ n, Icon, t, d }) => (
            <motion.div
              key={n}
              variants={fadeUp}
              className="grid grid-cols-[auto_1fr] gap-6 sm:gap-8 py-7 border-t border-[var(--graphite)]/20 last:border-b"
            >
              <span className="font-display text-[clamp(2.8rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-[var(--copper)]">
                {n}
              </span>
              <div className="pt-1 sm:pt-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="inline-flex items-center justify-center w-10 h-10 border border-[var(--graphite)]/25 rounded-full">
                    <Icon className="w-4 h-4 text-[var(--ink)]" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl tracking-tight">{t}</h3>
                </div>
                <p className="text-[var(--graphite)] text-sm sm:text-base leading-relaxed max-w-md">
                  {d}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA block — ink background */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
          animate={buyInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 bg-[var(--ink)] text-[var(--canvas)] px-8 sm:px-14 py-16 sm:py-20 text-center relative overflow-hidden"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 font-display text-[20vw] leading-none tracking-[-0.05em] text-[var(--canvas)] opacity-[0.04] select-none whitespace-nowrap"
          >
            Go
          </span>
          <div className="relative">
            <h3 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] tracking-[-0.02em] max-w-2xl mx-auto">
              
              Une bonne affaire qui n&apos;attend que vous.
            </h3>
            <p className="mt-5 text-[var(--canvas)]/70 max-w-md mx-auto text-base">
              Parcourez la collection et trouvez la machine qui vous correspond.
            </p>
            <Link
              href="#collection"
              className="mt-10 inline-flex items-center gap-2.5 bg-[var(--copper)] text-[var(--canvas)] px-8 py-4 text-sm font-medium hover:bg-[var(--canvas)] hover:text-[var(--ink)] transition-colors duration-300"
            >
              Parcourir les machines
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ───────────────────── CONTACT ───────────────────── */}
      <section
        id="contact"
        ref={contactRef}
        className="relative px-5 sm:px-8 lg:px-14 py-24 sm:py-32 overflow-hidden"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 translate-x-[8%] translate-y-[15%] font-display text-[30vw] leading-none tracking-[-0.05em] text-[var(--ink)] opacity-[0.05] select-none"
        >
          ?
        </span>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={contactInView ? "visible" : "hidden"}
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--copper)] font-medium">
              Contact
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.025em] mt-3 max-w-md">
              Une question ?<br />Écrivez-nous.
            </h2>
            <p className="mt-6 text-[var(--graphite)] text-base sm:text-lg leading-relaxed max-w-md">
              On répond directement, sans pression. Si vous hésitez entre deux machines ou voulez savoir ce qui arrive prochainement, laissez un mot.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 text-sm text-[var(--ink)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] animate-pulse" />
              <span className="font-medium">Réponse sous 24 h</span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={contactInView ? "visible" : "hidden"}
            className="bg-[var(--bone)] p-8 sm:p-10"
          >
            <div className="flex items-center gap-2 mb-6 text-[var(--graphite)]">
              <Mail className="w-4 h-4" />
              <span className="text-xs uppercase tracking-[0.2em] font-medium">Rejoindre la boutique</span>
            </div>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-[var(--graphite)] mb-2 font-medium">
                  Votre email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="vous@exemple.fr"
                  className="w-full bg-transparent border-b-2 border-[var(--graphite)]/25 focus:border-[var(--copper)] outline-none py-3 text-[var(--ink)] text-base placeholder:text-[var(--graphite)]/50 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[var(--ink)] text-[var(--canvas)] px-6 py-4 text-sm font-medium hover:bg-[var(--copper)] transition-colors duration-300"
              >
                
                Recevoir l&apos;accès boutique
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="mt-5 text-xs text-[var(--graphite)] leading-relaxed">
              
              Pas de spam. Un message pour vous ouvrir l&apos;accès, et c&apos;est tout.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
