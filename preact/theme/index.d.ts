import { type ReactNode } from "preact/compat";
export type Theme = "light" | "dark" | "system";
interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}
export declare function ThemeProvider({ children, storageKey, defaultTheme, }: {
    children: ReactNode;
    storageKey?: string;
    defaultTheme?: Theme;
}): import("preact").JSX.Element;
export declare function useTheme(): ThemeContextValue;
export declare function ThemeToggle({ className }: {
    className?: string;
}): import("preact").JSX.Element;
export {};
