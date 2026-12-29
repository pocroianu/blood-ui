import { type HTMLAttributes, type ReactNode } from "preact/compat";
export declare function AppShell({ children, header, footer, className, }: {
    children: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function Header({ brand, nav, actions, className, }: {
    brand: ReactNode;
    nav?: ReactNode;
    actions?: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function Footer({ children, className, }: {
    children: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
export declare function Separator({ orientation, className, ...props }: HTMLAttributes<HTMLDivElement> & {
    orientation?: "horizontal" | "vertical";
}): import("preact").JSX.Element;
export declare function EmptyState({ title, children, action, icon, className, }: {
    title: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
    icon?: ReactNode;
    className?: string;
}): import("preact").JSX.Element;
