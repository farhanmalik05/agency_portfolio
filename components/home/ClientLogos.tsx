"use client";

import { motion } from "framer-motion";
import { clients } from "@/lib/data";
import Section from "@/components/ui/Section";

export default function ClientLogos() {
    const doubled = [...clients, ...clients];

    return (
        <Section className="py-12 md:py-16 border-y border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 overflow-hidden">
            <div className="text-center mb-8">
                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">
                    Trusted by leading brands
                </p>
            </div>
            <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-neutral-950 to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-neutral-950 to-transparent z-10" />
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex gap-12 items-center"
                >
                    {doubled.map((client, i) => (
                        <div
                            key={`${client}-${i}`}
                            className="flex-shrink-0 px-6 py-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800/50 text-neutral-500 dark:text-neutral-400 font-semibold text-sm whitespace-nowrap hover:text-accent-500 hover:bg-accent-50 dark:hover:bg-accent-950/30 transition-all duration-200"
                        >
                            {client}
                        </div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
