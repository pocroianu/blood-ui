import { jsx as _jsx } from "preact/jsx-runtime";
import { cn } from "../lib/cn.js";
export function Button({ variant = "secondary", size = "md", className, type = "button", disabled, ...props }) {
    return (_jsx("button", { "data-slot": "button", "data-variant": variant, "data-size": size, type: type, disabled: disabled, className: cn("pui-btn", `pui-btn-${variant}`, `pui-btn-${size}`, className), ...props }));
}
export function Badge({ children, tone = "default", variant = "subtle", className, ...props }) {
    return (_jsx("span", { "data-slot": "badge", "data-pui-tone": tone, "data-variant": variant, className: cn("pui-badge", `pui-badge-${variant}`, className), ...props, children: children }));
}
