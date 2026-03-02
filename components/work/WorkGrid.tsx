"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/SectionHeader";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Shopify", "UI/UX", "Branding", "Video Ads"];

export default function WorkGrid() {
    const [active, setActive] = useState("All");

    const filtered =
        active === "All"
            ? projects
            : projects.filter((p) => p.tags.some((t) => t.toLowerCase().includes(active.toLowerCase()) || active.toLowerCase().includes(t.toLowerCase())));

    return (
        <div>
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 mb-10">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActive(cat)}
                        className={cn(
                            "px-5 py-2 rounded-2xl text-sm font-medium transition-all duration-200",
                            active === cat
                                ? "bg-accent-500 text-white shadow-glow"
                                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project, i) => (
                    <FadeIn key={project.id} delay={i * 0.06} direction="up">
                        <Link
                            href={`/case-studies/${project.id}`}
                            className="group block rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 card-hover"
                        >
                            <div
                                className={cn(
                                    "relative h-52 bg-gradient-to-br flex items-center justify-center overflow-hidden",
                                    project.color
                                )}
                            >
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                                <span className="text-white/20 text-8xl font-black tracking-tighter select-none transition-all duration-500 group-hover:text-white/30 group-hover:scale-110">
                                    {project.title.charAt(0)}
                                </span>
                                {/* Hover overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 flex items-center gap-2 text-white text-sm font-medium">
                                        View Case Study <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <Badge variant="default">{project.category}</Badge>
                                    <span className="text-xs text-neutral-400">{project.year}</span>
                                </div>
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
        </div>
    );
}
