import { type ReactNode } from "preact/compat";
export declare function BreakdownList({ children, className, }: {
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function BreakdownRow({ label, value, note, emphasis, className, }: {
    label: ReactNode;
    value: ReactNode;
    note?: ReactNode;
    emphasis?: "normal" | "subtotal" | "total";
    className?: string;
}): import("preact").JSX.Element;
export type Segment = {
    label: string;
    value: number;
    color?: string;
};
export declare function BreakdownBar({ items, label, format, locale, className, }: {
    items: readonly Segment[];
    label?: string;
    format?: (n: number) => string;
    locale?: string;
    className?: string;
}): import("preact").JSX.Element;
