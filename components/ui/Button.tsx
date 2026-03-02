import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
    href?: string;
    onClick?: () => void;
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "ghost" | "outline";
    size?: "sm" | "md" | "lg";
    className?: string;
    external?: boolean;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const variants = {
    primary:
        "bg-accent-500 text-white hover:bg-accent-600 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0",
    secondary:
        "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-100 hover:-translate-y-0.5",
    ghost:
        "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 hover:text-neutral-900 dark:hover:text-white",
    outline:
        "border-2 border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-accent-500 dark:hover:border-accent-400 hover:text-accent-500 dark:hover:text-accent-400 hover:-translate-y-0.5",
};

const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
};

export default function Button({
    href,
    onClick,
    children,
    variant = "primary",
    size = "md",
    className,
    external,
    type = "button",
    disabled,
}: ButtonProps) {
    const classes = cn(
        "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2",
        variants[variant],
        sizes[size],
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        className
    );

    if (href) {
        const isExternal = external || href.startsWith("http");
        return (
            <Link
                href={href}
                className={classes}
                {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
            >
                {children}
            </Link>
        );
    }

    return (
        <button type={type} onClick={onClick} className={classes} disabled={disabled}>
            {children}
        </button>
    );
}
