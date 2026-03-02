import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch to discuss your project. Let's create something extraordinary together.",
};

export default function ContactPage() {
    return (
        <>
            <section className="pt-32 pb-8 bg-neutral-50 dark:bg-neutral-950">
                <div className="container-width" />
            </section>
            <Section>
                <ContactForm />
            </Section>
        </>
    );
}
