import { type HTMLAttributes, type ReactNode } from "preact/compat";
export type CardDensity = "compact" | "normal" | "roomy";
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    children: ReactNode;
    title?: ReactNode;
    subtitle?: ReactNode;
    badge?: ReactNode;
    action?: ReactNode;
    density?: CardDensity;
}
export declare function Card({ children, title, subtitle, badge, action, density, className, ...props }: CardProps): import("preact").JSX.Element;
export declare function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("preact").JSX.Element;
export declare function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>): import("preact").JSX.Element;
export declare function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>): import("preact").JSX.Element;
export declare function CardAction({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("preact").JSX.Element;
export declare function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("preact").JSX.Element;
export declare function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("preact").JSX.Element;
