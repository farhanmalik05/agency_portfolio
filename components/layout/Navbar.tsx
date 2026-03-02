"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const prevPathname = useRef(pathname);
    useEffect(() => {
        if (prevPathname.current !== pathname) {
            prevPathname.current = pathname;
            const id = setTimeout(() => setMobileOpen(false), 0);
            return () => clearTimeout(id);
        }
    }, [pathname]);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    scrolled
                        ? "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-lg shadow-soft border-b border-neutral-200/50 dark:border-neutral-800/50 py-3"
                        : "bg-transparent py-5"
                )}
            >
                <nav className="container-width flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
                            AR
                        </div>
                        <span className="font-semibold text-neutral-900 dark:text-white">
                            Alex Rivera
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200",
                                        pathname === link.href
                                            ? "text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-950/30"
                                            : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/50"
                                    )}
                                >
                                    {link.label}
                                    {pathname === link.href && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 rounded-xl bg-accent-50 dark:bg-accent-950/30 -z-10"
                                        />
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Right actions */}
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <Link
                            href="/contact"
                            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-accent-500 text-white hover:bg-accent-600 hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Hire Me
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-x-0 top-[65px] z-40 glass border-b border-neutral-200/50 dark:border-neutral-800/50 p-4 md:hidden"
                    >
                        <ul className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                                            pathname === link.href
                                                ? "text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-950/30"
                                                : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/50"
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="mt-2">
                                <Link
                                    href="/contact"
                                    className="flex items-center justify-center px-4 py-3 text-sm font-medium rounded-xl bg-accent-500 text-white hover:bg-accent-600 transition-all duration-300"
                                >
                                    Hire Me
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
