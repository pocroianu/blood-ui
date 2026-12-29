import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { cn } from "../lib/cn.js";
export function Card({ children, title, subtitle, badge, action, density = "normal", className, ...props }) {
    const hasHeader = Boolean(title || subtitle || badge || action);
    return (_jsxs("section", { "data-slot": "card", "data-density": density, className: cn("pui-card", `pui-card-${density}`, className), ...props, children: [hasHeader ? (_jsxs(CardHeader, { children: [_jsxs("div", { className: "pui-card-heading", children: [title ? _jsx(CardTitle, { children: title }) : null, subtitle ? _jsx(CardDescription, { children: subtitle }) : null] }), badge || action ? (_jsxs(CardAction, { children: [badge, action] })) : null] })) : null, children] }));
}
export function CardHeader({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-header", className: cn("pui-card-head", className), ...props });
}
export function CardTitle({ className, ...props }) {
    return _jsx("h3", { "data-slot": "card-title", className: cn("pui-card-title", className), ...props });
}
export function CardDescription({ className, ...props }) {
    return _jsx("p", { "data-slot": "card-description", className: cn("pui-card-desc", className), ...props });
}
export function CardAction({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-action", className: cn("pui-card-action", className), ...props });
}
export function CardContent({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-content", className: cn("pui-card-content", className), ...props });
}
export function CardFooter({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-footer", className: cn("pui-card-footer", className), ...props });
}
