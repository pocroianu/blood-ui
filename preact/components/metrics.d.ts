import { type ReactNode } from "preact/compat";
import type { Tone } from "./button.js";
export interface AnimatedNumberProps {
    /** Display live results without interpolating intermediate amounts. */
    instant?: boolean;
    value: number;
    format?: (value: number) => string;
    className?: string;
}
export declare function AnimatedNumber({ value, format, className, }: AnimatedNumberProps): import("preact").JSX.Element;
export interface StatCardProps {
    label: ReactNode;
    value: ReactNode;
    context?: ReactNode;
    delta?: ReactNode;
    tone?: Tone;
    className?: string;
}
export declare function StatCard({ label, value, context, delta, tone, className, }: StatCardProps): import("preact").JSX.Element;
export declare function MetricStrip({ children, className, }: {
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
