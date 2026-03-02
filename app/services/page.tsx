import type { Metadata } from "next";
import { services } from "@/lib/data";
import Section from "@/components/ui/Section";
import { Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import {
    ShoppingBag, Layers, Palette, Video,
    CheckCircle2, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Shopify store design, UI/UX design, graphic design, and product video ads — everything your brand needs to grow and convert.",
};

const iconMap: Record<string, React.ElementType> = {
    ShoppingBag, Layers, Palette, Video,
};

export default function ServicesPage() {
    return (
        <>
            {/* Page Hero */}
            <section className="pt-32 pb-16 bg-neutral-50 dark:bg-neutral-950 text-center">
                <div className="container-width max-w-3xl">
                    <FadeIn>
                        <Badge variant="accent" className="mb-6">Services</Badge>
                        <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white leading-tight mb-6">
                            Everything your brand <span className="gradient-text">needs to grow</span>
                        </h1>
                        <p className="text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            Four focused services. One goal: measurable growth for your brand.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Services */}
            <Section>
                <div className="space-y-24">
                    {services.map((service, i) => {
                        const Icon = iconMap[service.icon];
                        const isEven = i % 2 === 0;
                        return (
                            <div
                                key={service.id}
                                id={service.id}
                                className={cn(
                                    "grid grid-cols-1 lg:grid-cols-2 gap-12 items-start",
                                    !isEven && "lg:flex-row-reverse"
                                )}
                            >
                                <FadeIn direction={isEven ? "left" : "right"}>
                                    <div>
                                        <div
                                            className={cn(
                                                "inline-flex p-4 rounded-2xl bg-gradient-to-br mb-6",
                                                service.color
                                            )}
                                        >
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                                            {service.title}
                                        </h2>
                                        <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-8">
                                            {service.description}
                                        </p>
                                        <Button href="/contact" size="lg">
                                            Start a Project <ArrowRight className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </FadeIn>

                                <FadeIn direction={isEven ? "right" : "left"} delay={0.15}>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {/* Process */}
                                        <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                                            <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-4">
                                                My Process
                                            </h3>
                                            <ol className="space-y-2">
                                                {service.process.map((step, j) => (
                                                    <li key={j} className="flex items-start gap-3">
                                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent-100 dark:bg-accent-950/40 text-accent-600 dark:text-accent-400 text-xs font-bold flex items-center justify-center mt-0.5">
                                                            {j + 1}
                                                        </div>
                                                        <span className="text-sm text-neutral-700 dark:text-neutral-300">
                                                            {step}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                        {/* Deliverables */}
                                        <div className="p-6 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800">
                                            <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-4">
                                                Deliverables
                                            </h3>
                                            <ul className="space-y-2">
                                                {service.deliverables.map((d, j) => (
                                                    <li key={j} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-sm text-neutral-700 dark:text-neutral-300">{d}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </FadeIn>
                            </div>
                        );
                    })}
                </div>
            </Section>

            {/* CTA */}
            <Section className="bg-neutral-50 dark:bg-neutral-900/20">
                <FadeIn direction="up">
                    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-500 via-accent-600 to-violet-600 p-12 md:p-16 text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-black/10 blur-3xl" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Not sure which service you need?
                            </h2>
                            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
                                Book a free 30-minute call and we&apos;ll figure out the best path forward for your brand together.
                            </p>
                            <Button
                                href="/contact"
                                size="lg"
                                className="bg-white text-accent-600 hover:bg-neutral-50 hover:shadow-xl"
                            >
                                Book a Free Call
                            </Button>
                        </div>
                    </div>
                </FadeIn>
            </Section>
        </>
    );
}
