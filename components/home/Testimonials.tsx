"use client";

import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Section from "@/components/ui/Section";

export default function Testimonials() {
    return (
        <Section id="testimonials">
            <FadeIn>
                <SectionHeader
                    eyebrow="Testimonials"
                    title="What clients say"
                    description="Real results from real clients. Here's what brands say about working with me."
                    centered
                    className="max-w-2xl mx-auto mb-16"
                />
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((t, i) => (
                    <FadeIn key={i} delay={i * 0.1} direction="up">
                        <div className="h-full p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                <Quote className="w-8 h-8 text-neutral-200 dark:text-neutral-700" />
                            </div>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6 text-balance">
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-neutral-900 dark:text-white">{t.author}</p>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}
