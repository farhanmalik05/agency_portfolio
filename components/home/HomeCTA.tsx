"use client";

import { ArrowRight, Calendar } from "lucide-react";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import FadeIn from "@/components/ui/FadeIn";

export default function HomeCTA() {
    return (
        <Section className="bg-neutral-50 dark:bg-neutral-900/20">
            <FadeIn direction="up">
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-500 via-accent-600 to-violet-600 p-12 md:p-20 text-center">
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-black/10 blur-3xl" />

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
                            Ready to build something<br />extraordinary?
                        </h2>
                        <p className="text-xl text-white/80 max-w-lg mx-auto mb-10 leading-relaxed">
                            Let&apos;s create a brand experience that drives real growth. Book a free 30-minute strategy call.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                href="/contact"
                                size="lg"
                                className="bg-white text-accent-600 hover:bg-neutral-50 hover:shadow-xl border-0"
                            >
                                <Calendar className="w-5 h-5" />
                                Book a Free Call
                            </Button>
                            <Button
                                href="/work"
                                variant="ghost"
                                size="lg"
                                className="text-white hover:bg-white/20 hover:text-white"
                            >
                                See My Work <ArrowRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </Section>
    );
}
