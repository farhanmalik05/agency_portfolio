"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import Button from "@/components/ui/Button";

const rotatingWords = ["Shopify Stores", "UI/UX Designs", "Brand Identities", "Video Ads"];

export default function Hero() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const [wordIndex, setWordIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((i) => (i + 1) % rotatingWords.length);
        }, 2200);
        return () => clearInterval(interval);
    }, []);

    return (
        <section
            ref={ref}
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950 pt-24"
        >
            {/* ── Background ── */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Dot grid */}
                <div className="absolute inset-0 bg-dot-grid opacity-60 dark:opacity-40" />

                {/* Gradient blobs */}
                <div className="absolute -top-40 -right-32 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-accent-200/70 to-accent-400/30 dark:from-accent-900/40 dark:to-accent-800/10 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-violet-100/80 to-blue-100/60 dark:from-violet-950/30 dark:to-blue-950/20 blur-3xl" />
                <div className="absolute top-1/2 left-[15%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-accent-100/50 to-transparent dark:from-accent-950/20 blur-2xl" />

                {/* Vertical accent line */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-px h-[50vh] bg-gradient-to-b from-accent-500/0 via-accent-500/25 to-accent-500/0" />
            </div>

            <motion.div
                style={{ y, opacity }}
                className="relative z-10 container-width text-center px-4"
            >
                {/* Status badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-neutral-900/80 border border-accent-200/70 dark:border-accent-800/60 text-accent-600 dark:text-accent-400 text-sm font-medium mb-8 shadow-soft backdrop-blur-sm"
                >
                    <Sparkles className="w-4 h-4" />
                    Available for new projects
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </motion.div>

                {/* Headline with animated rotating word */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white"
                >
                    I design{" "}
                    {/* Rotating word */}
                    <span className="inline-block relative min-w-[10px]">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={rotatingWords[wordIndex]}
                                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="gradient-text-hero inline-block"
                            >
                                {rotatingWords[wordIndex]}
                            </motion.span>
                        </AnimatePresence>
                    </span>
                    {" "}that{" "}
                    <br className="hidden sm:block" />
                    <span className="gradient-text">convert.</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 max-w-2xl mx-auto text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed"
                >
                    Premium{" "}
                    <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                        Shopify stores, UI/UX interfaces, brand identities &amp; video ads
                    </span>{" "}
                    that turn visitors into loyal customers.
                </motion.p>

                {/* Social proof */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-center justify-center gap-3 mt-6 mb-10"
                >
                    <div className="flex -space-x-2">
                        {["SW", "MC", "ER", "JW"].map((initials) => (
                            <div
                                key={initials}
                                className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-950 bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                            >
                                {initials}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="ml-1 font-semibold text-neutral-900 dark:text-white">5.0</span>
                        <span>from 50+ happy clients</span>
                    </div>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button href="/work" size="lg">
                        View My Work
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                    <Button href="/contact" variant="outline" size="lg">
                        Let&apos;s Talk
                    </Button>
                </motion.div>

                {/* Floating stat cards */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.55 }}
                    className="mt-16 flex flex-wrap items-center justify-center gap-4"
                >
                    {[
                        { value: "50+", label: "Happy Clients" },
                        { value: "120+", label: "Projects Delivered" },
                        { value: "4×", label: "Avg. Revenue Uplift" },
                    ].map(({ value, label }) => (
                        <div
                            key={label}
                            className="px-6 py-3.5 rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800/70 backdrop-blur-sm shadow-soft flex items-center gap-3"
                        >
                            <span className="text-2xl font-bold gradient-text">{value}</span>
                            <span className="text-sm text-neutral-500 dark:text-neutral-400">{label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="mt-16 flex flex-col items-center gap-2 text-neutral-400 dark:text-neutral-600"
                >
                    <span className="text-[10px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
                    <div className="w-px h-10 bg-gradient-to-b from-neutral-400 dark:from-neutral-600 to-transparent" />
                </motion.div>
            </motion.div>
        </section>
    );
}
