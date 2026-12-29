import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { useId, useState } from "preact/compat";
import { cn } from "../lib/cn.js";
export function Tooltip({ children, label = "More information", trigger, className, }) {
    const id = useId();
    const [open, setOpen] = useState(false);
    return (_jsxs("span", { "data-slot": "tooltip", className: cn("pui-tip", className), onMouseEnter: () => setOpen(true), onMouseLeave: () => setOpen(false), onBlur: (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
                setOpen(false);
            }
        }, onKeyDown: (e) => {
            if (e.key === "Escape")
                setOpen(false);
        }, children: [_jsx("button", { type: "button", className: "pui-tip-trigger", "aria-label": label, "aria-describedby": open ? id : undefined, onClick: () => setOpen((v) => !v), onFocus: () => setOpen(true), children: trigger ?? "?" }), open ? (_jsx("span", { id: id, role: "tooltip", className: "pui-tip-content", children: children })) : null] }));
}
