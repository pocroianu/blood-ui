import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "preact/compat";
export type Tone = "default" | "positive" | "warning" | "accent" | "destructive";
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}
export declare function Button({ variant, size, className, type, disabled, ...props }: ButtonProps): import("preact").JSX.Element;
export type BadgeVariant = "subtle" | "solid" | "outline";
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    tone?: Tone;
    variant?: BadgeVariant;
}
export declare function Badge({ children, tone, variant, className, ...props }: BadgeProps): import("preact").JSX.Element;
