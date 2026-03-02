import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { Star, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.id === slug);
    if (!project) return {};
    return {
        title: project.title,
        description: project.description,
    };
}

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const project = projects.find((p) => p.id === slug);
    if (!project) notFound();

    const others = projects.filter((p) => p.id !== slug).slice(0, 2);

    return (
        <>
            {/* Hero */}
            <section
                className={cn(
                    "relative pt-32 pb-20 bg-gradient-to-br overflow-hidden",
                    project.color
                )}
            >
                <div className="absolute inset-0 bg-black/30" />
                <div className="container-width relative z-10">
                    <FadeIn>
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-8 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Case Studies
                        </Link>
                        <Badge variant="default" className="mb-4 bg-white/20 text-white border-white/20 backdrop-blur-sm">
                            {project.category}
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
                            {project.title}
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl leading-relaxed">
                            {project.description}
                        </p>
                    </FadeIn>

                    {/* Results */}
                    <FadeIn delay={0.2} direction="up">
                        <div className="flex flex-wrap gap-4 mt-10">
                            {Object.entries(project.results).map(([key, val]) => (
                                <div
                                    key={key}
                                    className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20"
                                >
                                    <div className="text-2xl font-black text-white">{val}</div>
                                    <div className="text-sm text-white/70 capitalize mt-0.5">{key}</div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Content */}
            <Section>
                <div className="max-w-3xl">
                    {/* Overview */}
                    <FadeIn direction="up">
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Project Overview</h2>
                            <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">{project.overview}</p>
                        </div>
                    </FadeIn>

                    {/* Problem */}
                    <FadeIn direction="up" delay={0.05}>
                        <div className="mb-12 p-8 rounded-3xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50">
                            <h2 className="text-xl font-bold text-rose-700 dark:text-rose-400 mb-3">🔴 The Problem</h2>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{project.problem}</p>
                        </div>
                    </FadeIn>

                    {/* Strategy */}
                    <FadeIn direction="up" delay={0.1}>
                        <div className="mb-12 p-8 rounded-3xl bg-accent-50 dark:bg-accent-950/20 border border-accent-200 dark:border-accent-900/50">
                            <h2 className="text-xl font-bold text-accent-700 dark:text-accent-400 mb-3">🎯 The Strategy</h2>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{project.strategy}</p>
                        </div>
                    </FadeIn>

                    {/* Before / After placeholder */}
                    <FadeIn direction="up" delay={0.15}>
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Before & After</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {["Before", "After"].map((label) => (
                                    <div
                                        key={label}
                                        className={cn(
                                            "rounded-2xl h-48 flex items-center justify-center border",
                                            label === "Before"
                                                ? "bg-neutral-100 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
                                                : cn("bg-gradient-to-br border-0", project.color)
                                        )}
                                    >
                                        <span className={cn("font-bold text-xl", label === "After" ? "text-white/80" : "text-neutral-400 dark:text-neutral-500")}>
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Video placeholder */}
                    <FadeIn direction="up" delay={0.2}>
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Project Video</h2>
                            <div className="rounded-3xl bg-neutral-900 dark:bg-neutral-800 aspect-video flex items-center justify-center border border-neutral-700">
                                <div className="text-center text-neutral-400">
                                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
                                        <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-1" />
                                    </div>
                                    <p className="text-sm">Project Video</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Testimonial */}
                    <FadeIn direction="up" delay={0.25}>
                        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-soft-lg">
                            <div className="flex mb-4">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>
                            <p className="text-xl text-neutral-700 dark:text-neutral-300 italic leading-relaxed mb-6">
                                &ldquo;{project.testimonial.text}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold">
                                    {project.testimonial.author.split(" ").map((n) => n[0]).join("")}
                                </div>
                                <div>
                                    <p className="font-bold text-neutral-900 dark:text-white">{project.testimonial.author}</p>
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400">{project.testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* Other case studies */}
            <Section className="bg-neutral-50 dark:bg-neutral-900/20">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8">More Case Studies</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {others.map((p, i) => (
                        <FadeIn key={p.id} delay={i * 0.1} direction="up">
                            <Link
                                href={`/case-studies/${p.id}`}
                                className="group block rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 card-hover"
                            >
                                <div className={cn("h-40 bg-gradient-to-br flex items-center justify-center", p.color)}>
                                    <span className="text-white/30 text-6xl font-black">{p.title.charAt(0)}</span>
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                                        {p.title}
                                    </h3>
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400">{p.description}</p>
                                </div>
                            </Link>
                        </FadeIn>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Button href="/case-studies" variant="outline" size="lg">
                        View All Case Studies
                    </Button>
                </div>
            </Section>
        </>
    );
}
