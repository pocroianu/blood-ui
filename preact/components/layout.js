import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { cn } from "../lib/cn.js";
export function AppShell({ children, header, footer, className, }) {
    return (_jsxs("div", { "data-slot": "app-shell", className: cn("pui-shell", className), children: [header, _jsx("main", { "data-slot": "app-main", className: "pui-main", children: children }), footer] }));
}
export function Header({ brand, nav, actions, className, }) {
    return (_jsx("header", { "data-slot": "header", className: cn("pui-header", className), children: _jsxs("div", { className: "pui-wrap pui-header-inner", children: [_jsx("div", { className: "pui-brand", children: brand }), nav ? (_jsx("nav", { className: "pui-nav", "aria-label": "Primary", children: nav })) : null, actions ? _jsx("div", { className: "pui-header-actions", children: actions }) : null] }) }));
}
export function Footer({ children, className, }) {
    return (_jsx("footer", { "data-slot": "footer", className: cn("pui-footer", className), children: _jsx("div", { className: "pui-wrap pui-footer-inner", children: children }) }));
}
export function Separator({ orientation = "horizontal", className, ...props }) {
    return (_jsx("div", { "data-slot": "separator", role: "separator", "aria-orientation": orientation, className: cn("pui-separator", `pui-separator-${orientation}`, className), ...props }));
}
export function EmptyState({ title, children, action, icon, className, }) {
    return (_jsxs("div", { "data-slot": "empty-state", className: cn("pui-empty", className), children: [icon ? _jsx("div", { className: "pui-empty-icon", "aria-hidden": "true", children: icon }) : null, _jsx("strong", { className: "pui-empty-title", children: title }), children ? _jsx("p", { className: "pui-empty-copy", children: children }) : null, action ? _jsx("div", { className: "pui-empty-action", children: action }) : null] }));
}
