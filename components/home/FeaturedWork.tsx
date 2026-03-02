"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader, Badge } from "@/components/ui/SectionHeader";
import Section from "@/components/ui/Section";

const featured = projects.filter((p) => p.featured);

export default function FeaturedWork() {
    return (
        <Section className="bg-neutral-50 dark:bg-neutral-900/20" id="work">
            <FadeIn>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <SectionHeader
                        eyebrow="Featured Work"
                        title="Projects that moved the needle"
                        description="A selection of case studies where design had a direct impact on business outcomes."
                    />
                    <Link
                        href="/work"
                        className="flex items-center gap-2 text-sm font-medium text-accent-500 dark:text-accent-400 hover:gap-3 transition-all duration-200 whitespace-nowrap"
                    >
                        View all work <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featured.map((project, i) => (
                    <FadeIn key={project.id} delay={i * 0.12} direction="up">
                        <Link
                            href={`/case-studies/${project.id}`}
                            className="group block rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 card-hover"
                        >
                            {/* Image area */}
                            <div
                                className={cn(
                                    "relative h-52 bg-gradient-to-br flex items-center justify-center overflow-hidden",
                                    project.color
                                )}
                            >
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300" />
                                <span className="text-white/30 text-7xl font-black tracking-tighter select-none">
                                    {project.title.charAt(0)}
                                </span>
                                <div className="absolute top-4 left-4">
                                    <Badge variant="default" className="bg-white/20 text-white border-white/20 backdrop-blur-sm">
                                        {project.category}
                                    </Badge>
                                </div>
                                <div className="absolute bottom-4 right-4 flex gap-2">
                                    {Object.entries(project.results).slice(0, 2).map(([key, val]) => (
                                        <div key={key} className="px-3 py-1.5 rounded-xl bg-black/30 backdrop-blur-sm text-white text-xs font-bold">
                                            {val}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Content */}
                            <div className="p-6">
                                <p className="text-xs font-medium text-neutral-400 dark:text-neutral-500 mb-2">
                                    {project.year}
                                </p>
                                <h3 className="font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                        </Link>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}
