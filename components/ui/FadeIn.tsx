"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
    once?: boolean;
}

export default function FadeIn({
    children,
    delay = 0,
    duration = 0.5,
    direction = "up",
    className,
    once = true,
}: FadeInProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: "-50px" });

    const directionMap = {
        up: { y: 24 },
        down: { y: -24 },
        left: { x: -24 },
        right: { x: 24 },
        none: {},
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, ...directionMap[direction] }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
