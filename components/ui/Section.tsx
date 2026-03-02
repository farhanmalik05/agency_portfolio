import { cn } from "@/lib/utils";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    as?: React.ElementType;
}

export default function Section({
    children,
    className,
    id,
    as: Tag = "section",
}: SectionProps) {
    return (
        <Tag id={id} className={cn("section-padding", className)}>
            <div className="container-width">{children}</div>
        </Tag>
    );
}
