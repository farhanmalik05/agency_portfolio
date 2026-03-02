import Link from "next/link";
import { Github, Twitter, Instagram, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/data";

const socials = [
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Github, href: "https://github.com", label: "GitHub" },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-500 to-transparent opacity-60" />

            {/* Dark-mode gradient band */}
            <div className="absolute inset-0 dark:bg-gradient-to-b dark:from-neutral-950 dark:to-neutral-900/60 pointer-events-none" />

            {/* Subtle blob */}
            <div className="absolute -top-24 right-0 w-72 h-72 rounded-full bg-accent-500/5 dark:bg-accent-500/10 blur-3xl pointer-events-none" />

            <div className="relative container-width py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm shadow-glow">
                                AR
                            </div>
                            <span className="font-semibold text-neutral-900 dark:text-white text-lg">
                                Alex Rivera
                            </span>
                        </div>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs leading-relaxed">
                            Helping brands grow through premium design — Shopify stores, UI/UX, brand identity &amp; video ads.
                        </p>
                        <div className="flex items-center gap-2">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:text-white hover:bg-accent-500 dark:hover:bg-accent-500 transition-all duration-200 border border-neutral-200 dark:border-neutral-800 hover:border-accent-500"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-5 uppercase tracking-wider">
                            Quick Links
                        </h3>
                        <ul className="space-y-2.5">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors flex items-center gap-1"
                                    >
                                        <span className="animated-underline">{link.label}</span>
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all duration-200" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-5 uppercase tracking-wider">
                            Get in Touch
                        </h3>
                        <div className="space-y-4">
                            <a
                                href="mailto:hello@alexrivera.design"
                                className="flex items-center gap-2.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors group"
                            >
                                <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 group-hover:bg-accent-50 dark:group-hover:bg-accent-950/40 transition-colors">
                                    <Mail className="w-4 h-4" />
                                </span>
                                hello@alexrivera.design
                            </a>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-accent-500 text-white hover:bg-accent-600 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                            >
                                Start a Project <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-14 pt-6 border-t border-neutral-200 dark:border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-neutral-400 dark:text-neutral-500">
                        © {new Date().getFullYear()} Alex Rivera Design. All rights reserved.
                    </p>
                    <p className="text-xs text-neutral-400 dark:text-neutral-500">
                        Crafted with precision &amp; passion ✦
                    </p>
                </div>
            </div>
        </footer>
    );
}
