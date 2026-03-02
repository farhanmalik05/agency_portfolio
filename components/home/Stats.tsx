"use client";

import { stats } from "@/lib/data";
import Section from "@/components/ui/Section";
import FadeIn from "@/components/ui/FadeIn";

export default function Stats() {
    return (
        <Section className="bg-neutral-900 dark:bg-neutral-950 border-y border-neutral-800">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                {stats.map((stat, i) => (
                    <FadeIn key={stat.label} delay={i * 0.1} direction="up">
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-black text-white mb-2 gradient-text">
                                {stat.value}
                            </div>
                            <div className="text-sm text-neutral-400 font-medium leading-tight">
                                {stat.label}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}
