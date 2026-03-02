import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import Section from "@/components/ui/Section";
import { Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "Case Studies",
    description:
        "In-depth case studies covering strategy, design process, and measurable results.",
};

export default function CaseStudiesPage() {
    return (
        <>
            <section className="pt-32 pb-16 bg-neutral-50 dark:bg-neutral-950 text-center">
                <div className="container-width max-w-3xl">
                    <FadeIn>
                        <Badge variant="accent" className="mb-6">Case Studies</Badge>
                        <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white leading-tight mb-6">
                            Design with <span className="gradient-text">proven results</span>
                        </h1>
                        <p className="text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            Deep dives into the strategy, design decisions, and measurable outcomes behind each project.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <FadeIn key={project.id} delay={i * 0.1} direction="up">
                            <Link
                                href={`/case-studies/${project.id}`}
                                className="group block rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 card-hover"
                            >
                                {/* Cover */}
                                <div className={cn("relative h-64 bg-gradient-to-br flex items-center justify-center overflow-hidden", project.color)}>
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                                    <span className="text-white/20 text-9xl font-black tracking-tighter select-none group-hover:text-white/30 group-hover:scale-110 transition-all duration-500">
                                        {project.title.charAt(0)}
                                    </span>
                                    {/* Results overlay */}
                                    <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                                        {Object.entries(project.results).slice(0, 3).map(([key, val]) => (
                                            <div key={key} className="px-3 py-1.5 rounded-xl bg-black/30 backdrop-blur-sm text-white text-xs font-bold">
                                                {val}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Content */}
                                <div className="p-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <Badge variant="default">{project.category}</Badge>
                                        <span className="text-xs text-neutral-400">{project.year}</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                                        {project.title}
                                    </h2>
                                    <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed mb-5">
                                        {project.description}
                                    </p>
                                    <div className="flex items-center gap-1 text-sm font-medium text-accent-500 dark:text-accent-400 group-hover:gap-2 transition-all duration-200">
                                        Read Case Study <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        </FadeIn>
                    ))}
                </div>
            </Section>
        </>
    );
}
