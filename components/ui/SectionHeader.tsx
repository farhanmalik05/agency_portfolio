import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "default" | "accent" | "outline";
    className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide",
                {
                    "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400":
                        variant === "default",
                    // Vivid accent: left accent bar + stronger background
                    "relative pl-4 bg-accent-50 dark:bg-accent-950/50 text-accent-600 dark:text-accent-400 border border-accent-200/60 dark:border-accent-800/60 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-3 before:w-[3px] before:rounded-r-full before:bg-accent-500":
                        variant === "accent",
                    "border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400":
                        variant === "outline",
                },
                className
            )}
        >
            {children}
        </span>
    );
}

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    centered?: boolean;
    className?: string;
}

export function SectionHeader({
    eyebrow,
    title,
    description,
    centered = false,
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "max-w-2xl",
                centered && "mx-auto text-center",
                className
            )}
        >
            {eyebrow && (
                <Badge variant="accent" className="mb-5">
                    {eyebrow}
                </Badge>
            )}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white leading-tight tracking-tight">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
}
