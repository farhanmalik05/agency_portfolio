import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import { Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";
import WorkGrid from "@/components/work/WorkGrid";

export const metadata: Metadata = {
    title: "Work",
    description:
        "Browse the portfolio — Shopify stores, UI/UX designs, brand identities, and product video ads.",
};

export default function WorkPage() {
    return (
        <>
            <section className="pt-32 pb-16 bg-neutral-50 dark:bg-neutral-950 text-center">
                <div className="container-width max-w-3xl">
                    <FadeIn>
                        <Badge variant="accent" className="mb-6">Portfolio</Badge>
                        <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white leading-tight mb-6">
                            Work that <span className="gradient-text">speaks for itself</span>
                        </h1>
                        <p className="text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            120+ projects delivered. Here&apos;s a curated selection — filtered by the type of work you&apos;re interested in.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <Section>
                <WorkGrid />
            </Section>
        </>
    );
}
