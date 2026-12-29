import { type ReactNode } from "preact/compat";
export type NumberSliderInputProps = {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step?: number;
    prefix?: string;
    suffix?: string;
    locale?: string;
    presets?: readonly number[];
    hint?: ReactNode;
    className?: string;
};
export declare function NumberSliderInput({ label, value, onChange, min, max, step, prefix, suffix, locale, presets, hint, className, }: NumberSliderInputProps): import("preact").JSX.Element;
export declare function SegmentedControl<T extends string>({ label, value, onChange, options, className, }: {
    label: string;
    value: T;
    onChange: (next: T) => void;
    options: readonly {
        label: string;
        value: T;
    }[];
    className?: string;
}): import("preact").JSX.Element;
export interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
    className?: string;
}
export declare function Switch({ checked, onCheckedChange, label, description, disabled, className, }: SwitchProps): import("preact").JSX.Element;
export declare function Tabs({ value, defaultValue, onValueChange, children, className, }: {
    value?: string;
    defaultValue?: string;
    onValueChange?: (next: string) => void;
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function TabsList({ children, label, className, }: {
    children: ReactNode;
    label?: string;
    className?: string;
}): import("preact").JSX.Element;
export declare function TabsTrigger({ value, children, className, }: {
    value: string;
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function TabsContent({ value, children, className, }: {
    value: string;
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element | null;
