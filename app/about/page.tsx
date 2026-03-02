import type { Metadata } from "next";
import { skills, tools, experience } from "@/lib/data";
import Section from "@/components/ui/Section";
import { SectionHeader, Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn about Alex Rivera — designer, storyteller, and Shopify expert with 6+ years helping brands achieve growth through premium design.",
};

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 bg-neutral-50 dark:bg-neutral-950">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <FadeIn direction="left">
                            <div>
                                <Badge variant="accent" className="mb-6">About Me</Badge>
                                <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white leading-tight mb-6">
                                    I design with{" "}
                                    <span className="gradient-text">purpose.</span>
                                </h1>
                                <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-8">
                                    Hi, I&apos;m Alex — a brand & UX designer with a passion for helping DTC brands grow through premium, conversion-focused design. With 6+ years of experience and 120+ projects, I&apos;ve learned what separates great design from design that actually moves the needle.
                                </p>
                                <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-10">
                                    I specialize in Shopify store design, UI/UX interfaces, visual brand identity, and high-performance video ads — everything a growing brand needs in one place.
                                </p>
                                <Button href="/contact" size="lg">
                                    Work with me <ArrowRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </FadeIn>

                        {/* Photo placeholder */}
                        <FadeIn direction="right" delay={0.2}>
                            <div className="relative">
                                <div className="aspect-[4/5] w-full max-w-md mx-auto rounded-[2rem] bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-950/50 dark:to-accent-900/30 border border-accent-200 dark:border-accent-800 overflow-hidden flex items-center justify-center">
                                    <div className="text-center p-8">
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-black text-3xl mx-auto mb-4 shadow-glow-lg">
                                            AR
                                        </div>
                                        <p className="text-accent-600 dark:text-accent-400 font-semibold">Alex Rivera</p>
                                        <p className="text-accent-500/70 dark:text-accent-500/60 text-sm mt-1">Designer & Creative Director</p>
                                    </div>
                                </div>
                                {/* Floating badge */}
                                <div className="absolute -bottom-4 -right-4 bg-white dark:bg-neutral-900 rounded-2xl p-4 shadow-soft-lg border border-neutral-200 dark:border-neutral-800">
                                    <div className="flex items-center gap-2">
                                        <span className="text-2xl font-black text-neutral-900 dark:text-white">120+</span>
                                        <span className="text-xs text-neutral-500 dark:text-neutral-400 leading-tight">Projects<br />Delivered</span>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Design Philosophy */}
            <Section className="bg-white dark:bg-neutral-900/30">
                <FadeIn>
                    <SectionHeader
                        eyebrow="Philosophy"
                        title="Design should earn its keep"
                        description="Great design isn't decoration — it's strategy made visual. I believe every design decision should be backed by a clear reason: conversion, clarity, or connection."
                        centered
                        className="max-w-3xl mx-auto mb-16"
                    />
                </FadeIn>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: "Clarity First", desc: "If it needs explanation, it needs redesign. I strip away the noise and guide users intuitively." },
                        { title: "Results-Driven", desc: "Every design decision is measured against the business goal — not just aesthetics." },
                        { title: "Brand-Led", desc: "I build from the brand out — every detail reinforces the story you want to tell." },
                    ].map((item, i) => (
                        <FadeIn key={item.title} delay={i * 0.1} direction="up">
                            <div className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">{item.title}</h3>
                                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* Skills */}
            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <FadeIn direction="left">
                            <SectionHeader
                                eyebrow="Skills"
                                title="Core competencies"
                                className="mb-10"
                            />
                        </FadeIn>
                        <div className="space-y-5">
                            {skills.map((skill, i) => (
                                <FadeIn key={skill.name} delay={i * 0.05} direction="left">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1.5">
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">{skill.name}</span>
                                            <span className="text-neutral-400 dark:text-neutral-500">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>

                    <div>
                        <FadeIn direction="right">
                            <SectionHeader
                                eyebrow="Tools"
                                title="Tools I use daily"
                                className="mb-10"
                            />
                        </FadeIn>
                        <div className="flex flex-wrap gap-3">
                            {tools.map((tool, i) => (
                                <FadeIn key={tool} delay={i * 0.04} direction="up">
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-accent-50 hover:text-accent-600 dark:hover:bg-accent-950/30 dark:hover:text-accent-400 transition-all duration-200">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
                                        {tool}
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* Experience Timeline */}
            <Section className="bg-neutral-50 dark:bg-neutral-900/20">
                <FadeIn>
                    <SectionHeader
                        eyebrow="Experience"
                        title="My journey"
                        centered
                        className="max-w-xl mx-auto mb-16"
                    />
                </FadeIn>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-accent-500 to-transparent" />
                    <div className="space-y-8">
                        {experience.map((item, i) => (
                            <FadeIn key={i} delay={i * 0.1} direction="left">
                                <div className="relative pl-12">
                                    <div className="absolute left-0 top-1.5 w-[31px] h-[31px] rounded-full bg-accent-500 border-4 border-white dark:border-neutral-950 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-white" />
                                    </div>
                                    <span className="text-xs font-semibold text-accent-500 dark:text-accent-400 tracking-wide">
                                        {item.year}
                                    </span>
                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mt-0.5 mb-0.5">
                                        {item.role}
                                    </h3>
                                    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                                        {item.company}
                                    </p>
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </Section>
        </>
    );
}
