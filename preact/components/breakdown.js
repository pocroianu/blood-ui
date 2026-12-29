import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { scale } from "../../core.js";
import { useState } from "preact/compat";
import { cn } from "../lib/cn.js";
import { formatNumber, formatPercent } from "../utils/format.js";
import { EmptyState } from "./layout.js";
export function BreakdownList({ children, className, }) {
    return (_jsx("dl", { "data-slot": "breakdown-list", className: cn("pui-list", className), children: children }));
}
export function BreakdownRow({ label, value, note, emphasis = "normal", className, }) {
    return (_jsxs("div", { "data-slot": "breakdown-row", "data-emphasis": emphasis, className: cn("pui-list-row", `pui-row-${emphasis}`, className), children: [_jsxs("dt", { className: "pui-row-label", children: [_jsx("span", { children: label }), note ? _jsx("span", { className: "pui-row-note", children: note }) : null] }), _jsx("dd", { className: "pui-row-value pui-nums", children: value })] }));
}
export function BreakdownBar({ items, label = "Breakdown", format = (n) => formatNumber(n, "ro-RO", { maximumFractionDigits: 20 }), locale = "ro-RO", className, }) {
    const [active, setActive] = useState(null);
    const parts = items.filter((x) => x.value > 0 && Number.isFinite(x.value));
    const total = parts.reduce((sum, x) => sum + x.value, 0);
    if (!total) {
        return _jsx(EmptyState, { title: "No positive amounts" });
    }
    const color = (i) => parts[i].color ?? `var(--pui-series-${i % 5})`;
    const activePart = active !== null && parts[active] ? parts[active] : null;
    return (_jsxs("div", { "data-slot": "breakdown-bar", role: "group", "aria-label": label, className: cn("pui-chart", className), onMouseLeave: () => setActive(null), children: [_jsxs("div", { className: "pui-chart-readout pui-nums", "aria-live": "polite", children: [_jsx("span", { className: "pui-readout-name", children: activePart ? activePart.label : "Total" }), _jsxs("span", { className: "pui-readout-figures", children: [_jsx("strong", { children: format(activePart ? activePart.value : total) }), _jsx("span", { className: "pui-readout-share", children: formatPercent(activePart ? activePart.value / total : 1, locale) })] })] }), _jsx("div", { className: "pui-track", "aria-hidden": "true", children: parts.map((p, i) => {
                    const dimmed = active !== null && active !== i;
                    return (_jsx("span", { className: "pui-track-segment", style: {
                            opacity: dimmed ? 0.28 : 1,
                            flex: Math.max(1, scale(Math.round(p.value / total * 400000), 400000)),
                            backgroundColor: color(i),
                        }, onMouseEnter: () => setActive(i) }, p.label));
                }) }), _jsx("div", { className: "pui-legend-list", children: parts.map((p, i) => {
                    const share = formatPercent(p.value / total, locale);
                    const isPressed = active === i;
                    return (_jsxs("button", { type: "button", className: "pui-legend pui-nums", "data-active": isPressed ? "true" : "false", "aria-label": [p.label, format(p.value), share].join(" "), "aria-pressed": isPressed, onMouseEnter: () => setActive(i), onClick: () => setActive(isPressed ? null : i), onFocus: () => setActive(i), onBlur: () => setActive(null), onKeyDown: (e) => {
                            if (e.key === "Escape")
                                setActive(null);
                        }, children: [_jsxs("span", { className: "pui-legend-left", children: [_jsx("i", { className: "pui-swatch", style: { backgroundColor: color(i) }, "aria-hidden": "true" }), _jsx("span", { className: "pui-legend-name", children: p.label })] }), _jsxs("span", { className: "pui-legend-right", children: [_jsx("strong", { children: format(p.value) }), _jsx("span", { className: "pui-legend-share", children: share })] })] }, p.label));
                }) })] }));
}
