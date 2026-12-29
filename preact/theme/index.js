import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { createContext, useContext, useEffect, useState, } from "preact/compat";
const ThemeContext = createContext(null);
export function ThemeProvider({ children, storageKey = "pui-theme", defaultTheme = "system", }) {
    const [theme, setThemeState] = useState(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved === "light" || saved === "dark" || saved === "system") {
                return saved;
            }
        }
        catch {
            // Storage unavailable
        }
        return defaultTheme;
    });
    useEffect(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved === "light" || saved === "dark" || saved === "system") {
                setThemeState(saved);
            }
            else {
                setThemeState(defaultTheme);
            }
        }
        catch {
            // Storage unavailable
        }
    }, [storageKey, defaultTheme]);
    useEffect(() => {
        if (typeof document !== "undefined") {
            document.documentElement.setAttribute("data-theme", theme);
        }
    }, [theme]);
    function setTheme(next) {
        setThemeState(next);
        try {
            localStorage.setItem(storageKey, next);
        }
        catch {
            // Storage unavailable
        }
    }
    return (_jsx(ThemeContext.Provider, { value: { theme, setTheme }, children: _jsx("div", { "data-slot": "theme-root", "data-theme": theme, className: "pui-root", children: children }) }));
}
export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("Wrap this component in ThemeProvider");
    }
    return ctx;
}
const THEME_OPTIONS = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
];
export function ThemeToggle({ className = "" }) {
    const { theme, setTheme } = useTheme();
    return (_jsx("div", { "data-slot": "theme-toggle", role: "radiogroup", "aria-label": "Color theme", className: "pui-theme-toggle " + className, children: THEME_OPTIONS.map((option) => {
            const active = theme === option.value;
            return (_jsxs("button", { type: "button", role: "radio", "aria-checked": active, className: "pui-theme-option", "data-active": active ? "true" : "false", onClick: () => setTheme(option.value), children: [active ? (_jsx("span", { className: "pui-theme-pill", "aria-hidden": "true" })) : null, _jsx("span", { className: "pui-theme-label", children: option.label })] }, option.value));
        }) }));
}
