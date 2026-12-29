import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { cn } from "../lib/cn.js";
import { formatNumber } from "../utils/format.js";
export function AnimatedNumber({ value, format = (n) => formatNumber(Math.round(n), "en-US"), className, }) {
    return (_jsx("span", { "data-slot": "animated-number", className: cn("pui-nums", className), children: format(value) }));
}
export function StatCard({ label, value, context, delta, tone = "default", className, }) {
    return (_jsxs("div", { "data-slot": "stat-card", className: cn("pui-stat-card", className), children: [_jsxs("div", { className: "pui-stat-head", children: [_jsx("span", { className: "pui-stat-label", children: label }), delta ? (_jsx("span", { className: "pui-stat-delta pui-nums", "data-pui-tone": tone, children: delta })) : null] }), _jsx("strong", { className: "pui-stat-value pui-nums", "data-pui-tone": tone, children: value }), context ? _jsx("div", { className: "pui-stat-context", children: context }) : null] }));
}
export function MetricStrip({ children, className, }) {
    return (_jsx("div", { "data-slot": "metric-strip", className: cn("pui-strip", className), children: children }));
}
