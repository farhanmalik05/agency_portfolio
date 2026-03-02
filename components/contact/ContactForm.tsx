"use client";

import { useState } from "react";
import { Mail, Twitter, Instagram, Linkedin, Calendar, Send, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/SectionHeader";
import FadeIn from "@/components/ui/FadeIn";

const socials = [
    { icon: Twitter, label: "Twitter", href: "https://twitter.com", handle: "@alexrivera_" },
    { icon: Instagram, label: "Instagram", href: "https://instagram.com", handle: "@alexrivera.design" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", handle: "in/alexrivera" },
];

export default function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1200));
        setSubmitted(true);
        setLoading(false);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-8">
                <FadeIn direction="left">
                    <div>
                        <Badge variant="accent" className="mb-4">Let&apos;s Connect</Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white leading-tight mb-4">
                            Start a project
                        </h1>
                        <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            Have a project in mind? I&apos;d love to hear about it. Fill in the form and I&apos;ll get back to you within 24 hours.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn direction="left" delay={0.1}>
                    <a
                        href="mailto:hello@alexrivera.design"
                        className="flex items-center gap-3 p-4 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-all duration-200 group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-950/40 flex items-center justify-center text-accent-600 dark:text-accent-400">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-neutral-400 mb-0.5">Email</p>
                            <p className="font-medium text-neutral-900 dark:text-white group-hover:text-accent-500 transition-colors">
                                hello@alexrivera.design
                            </p>
                        </div>
                    </a>
                </FadeIn>

                <FadeIn direction="left" delay={0.15}>
                    <Button href="#" size="lg" className="w-full justify-center" external>
                        <Calendar className="w-5 h-5" />
                        Book a Free 30-Min Call
                    </Button>
                </FadeIn>

                <FadeIn direction="left" delay={0.2}>
                    <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Follow along</p>
                        <div className="space-y-3">
                            {socials.map(({ icon: Icon, label, href, handle }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                    <span className="font-medium">{handle}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
                <FadeIn direction="right" delay={0.1}>
                    {submitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20 px-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center mb-6">
                                <CheckCircle className="w-8 h-8 text-emerald-500" />
                            </div>
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">Message sent!</h2>
                            <p className="text-neutral-500 dark:text-neutral-400 max-w-sm">
                                Thanks for reaching out, {form.name.split(" ")[0]}! I&apos;ll review your message and reply within 24 hours.
                            </p>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="p-8 md:p-10 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-soft space-y-6"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                        Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                        Email
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="your@email.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                    Service
                                </label>
                                <select
                                    value={form.service}
                                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                                >
                                    <option value="">Select a service...</option>
                                    <option>Shopify Store Design</option>
                                    <option>UI/UX Design</option>
                                    <option>Graphic Design</option>
                                    <option>Product Video Ads</option>
                                    <option>Multiple / Not Sure</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    placeholder="Tell me about your project, goals, timeline and budget..."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full justify-center"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        Send Message
                                    </>
                                )}
                            </Button>
                        </form>
                    )}
                </FadeIn>
            </div>
        </div>
    );
}
