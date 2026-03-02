"use client";

import {
    ShoppingBag,
    Layers,
    Palette,
    Video,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Section from "@/components/ui/Section";

const iconMap: Record<string, React.ElementType> = {
    ShoppingBag,
    Layers,
    Palette,
    Video,
};

export default function ServicesOverview() {
    return (
        <Section id="services" className="bg-neutral-100/50 dark:bg-neutral-900/50">
            <FadeIn>
                <SectionHeader
                    eyebrow="What I Do"
                    title="Services built to grow your brand"
                    description="From pixel-perfect design to performance-driven video ads — every service is crafted to deliver measurable results."
                    centered
                    className="max-w-2xl mx-auto mb-16"
                />
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, i) => {
                    const Icon = iconMap[service.icon];
                    return (
                        <FadeIn key={service.id} delay={i * 0.1} direction="up">
                            <Link
                                href={`/services#${service.id}`}
                                className={cn(
                                    "group relative block p-8 rounded-3xl overflow-hidden",
                                    "bg-white dark:bg-neutral-900",
                                    "glow-card card-hover"
                                )}
                            >
                                {/* Subtle top-right corner glow on hover */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent-500/0 group-hover:bg-accent-500/8 dark:group-hover:bg-accent-400/10 blur-2xl transition-all duration-500" />

                                <div
                                    className={cn(
                                        "inline-flex p-3.5 rounded-2xl bg-gradient-to-br mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300",
                                        service.color,
                                    )}
                                >
                                    <Icon className="w-6 h-6 text-white" />
                                </div>

                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-200">
                                    {service.title}
                                </h3>
                                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                                    {service.shortDesc}
                                </p>

                                <div className="flex items-center gap-1.5 text-sm font-semibold text-accent-500 dark:text-accent-400 group-hover:gap-3 transition-all duration-200">
                                    Learn more <ArrowRight className="w-4 h-4" />
                                </div>
                            </Link>
                        </FadeIn>
                    );
                })}
            </div>
        </Section>
    );
}
