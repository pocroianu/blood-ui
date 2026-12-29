import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { snap, toggle, scale } from "../../core.js";
import { createContext, useContext, useId, useRef, useState, } from "preact/compat";
import { cn } from "../lib/cn.js";
import { formatNumber } from "../utils/format.js";
export function NumberSliderInput({ label, value, onChange, min, max, step = 1, prefix, suffix, locale = "ro-RO", presets = [], hint, className, }) {
    const id = useId();
    const [draft, setDraft] = useState(null);
    const fmt = (n) => formatNumber(n, locale, { maximumFractionDigits: 20 });
    const decimal = new Intl.NumberFormat(locale)
        .formatToParts(1.1)
        .find((p) => p.type === "decimal")?.value ?? ".";
    function change(n) {
        if (!Number.isFinite(n))
            return;
        const ticks = Math.min(Math.floor((max - min) / step + 1e-10), Math.max(0, Math.round((n - min) / step)));
        const count = Math.floor((max - min) / step + 1e-10);
        // Keep fractional ticks for Blood's half-up rounding, bounded to u32.
        const units = Math.min(1000, Math.floor(4000000000 / Math.max(1, count)));
        const snapped = units ? snap(Math.round(Math.min(count, Math.max(0, (n - min) / step)) * units), count * units, units) / units : ticks;
        onChange(Number((min + snapped * step).toPrecision(15)));
    }
    function commit() {
        if (draft?.trim()) {
            const normalized = draft
                .trim()
                .replace(new RegExp(`[^0-9\\-${decimal === "." ? "\\." : decimal}]`, "g"), "")
                .replace(decimal, ".");
            if (normalized)
                change(Number(normalized));
        }
        setDraft(null);
    }
    const ratio = max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;
    return (_jsxs("div", { "data-slot": "number-slider", className: cn("pui-slider-field pui-nums", className), children: [_jsxs("div", { className: "pui-slider-head", children: [_jsx("label", { htmlFor: id, className: "pui-field-label", children: label }), hint ? _jsx("span", { className: "pui-field-hint", children: hint }) : null] }), _jsxs("div", { className: "pui-input-box", children: [prefix ? _jsx("span", { className: "pui-affix", children: prefix }) : null, _jsx("input", { id: id, inputMode: "decimal", value: draft ?? fmt(value), onFocus: (e) => {
                            setDraft(String(value).replace(".", decimal));
                            e.currentTarget.select();
                        }, onChange: (e) => setDraft(e.currentTarget.value), onBlur: commit, onKeyDown: (e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                e.currentTarget.blur();
                            }
                            if (e.key === "Escape")
                                setDraft(null);
                        } }), suffix ? _jsx("span", { className: "pui-affix", children: suffix }) : null] }), _jsx("div", { className: "pui-range-wrap", style: { "--pui-progress": `${scale(Math.round(ratio * 1000), 100000) / 100}%` }, children: _jsx("input", { "aria-label": label + " slider", "aria-valuetext": [prefix, fmt(value), suffix].filter(Boolean).join(" "), type: "range", min: min, max: max, step: step, value: value, onChange: (e) => change(e.currentTarget.valueAsNumber) }) }), presets.length > 0 ? (_jsx("div", { className: "pui-chips", role: "group", "aria-label": label + " presets", children: presets.map((n) => (_jsx("button", { type: "button", className: "pui-chip", "aria-pressed": value === n, onClick: () => change(n), children: fmt(n) }, n))) })) : null] }));
}
export function SegmentedControl({ label, value, onChange, options, className, }) {
    const name = useId();
    return (_jsx("div", { "data-slot": "segmented-control", role: "radiogroup", "aria-label": label, className: cn("pui-segments", className), children: options.map((o) => {
            const active = value === o.value;
            return (_jsxs("label", { className: "pui-segment", "data-active": active ? "true" : "false", children: [_jsx("input", { type: "radio", name: name, checked: active, onChange: () => onChange(o.value) }), active ? (_jsx("span", { className: "pui-segment-pill", "aria-hidden": "true" })) : null, _jsx("span", { className: "pui-segment-label", children: o.label })] }, o.value));
        }) }));
}
export function Switch({ checked, onCheckedChange, label, description, disabled = false, className, }) {
    const id = useId();
    return (_jsxs("div", { "data-slot": "switch-field", className: cn("pui-switch-row", className), children: [_jsxs("div", { className: "pui-switch-copy", children: [_jsx("label", { htmlFor: id, className: "pui-switch-label", children: label }), description ? _jsx("span", { className: "pui-switch-desc", children: description }) : null] }), _jsx("button", { id: id, "data-slot": "switch", type: "button", role: "switch", "aria-checked": checked, disabled: disabled, className: "pui-switch", "data-state": checked ? "checked" : "unchecked", onClick: () => onCheckedChange(Boolean(toggle(Number(checked), Number(disabled)))), children: _jsx("span", { className: "pui-switch-thumb", style: { transform: checked ? "translateX(18px)" : "none" }, "aria-hidden": "true" }) })] }));
}
const TabsContext = createContext(null);
export function Tabs({ value, defaultValue = "", onValueChange, children, className, }) {
    const [internal, setInternal] = useState(defaultValue);
    const current = value ?? internal;
    const baseId = useId();
    function setValue(next) {
        if (value === undefined)
            setInternal(next);
        onValueChange?.(next);
    }
    return (_jsx(TabsContext.Provider, { value: { value: current, setValue, baseId }, children: _jsx("div", { "data-slot": "tabs", className: cn("pui-tabs", className), children: children }) }));
}
export function TabsList({ children, label = "Tabs", className, }) {
    const ref = useRef(null);
    function onKeyDown(e) {
        const triggers = Array.from(ref.current?.querySelectorAll('[role="tab"]:not(:disabled)') ?? []);
        if (!triggers.length)
            return;
        const index = triggers.indexOf(document.activeElement);
        if (index === -1)
            return;
        let nextIndex = -1;
        if (e.key === "ArrowRight")
            nextIndex = (index + 1) % triggers.length;
        if (e.key === "ArrowLeft")
            nextIndex = (index - 1 + triggers.length) % triggers.length;
        if (e.key === "Home")
            nextIndex = 0;
        if (e.key === "End")
            nextIndex = triggers.length - 1;
        if (nextIndex !== -1) {
            e.preventDefault();
            triggers[nextIndex].focus();
            triggers[nextIndex].click();
        }
    }
    return (_jsx("div", { ref: ref, "data-slot": "tabs-list", role: "tablist", "aria-label": label, className: cn("pui-tabs-list", className), onKeyDown: onKeyDown, children: children }));
}
export function TabsTrigger({ value, children, className, }) {
    const ctx = useContext(TabsContext);
    if (!ctx)
        throw new Error("TabsTrigger must be used inside Tabs");
    const active = ctx.value === value;
    return (_jsxs("button", { "data-slot": "tabs-trigger", type: "button", role: "tab", id: `${ctx.baseId}-tab-${value}`, "aria-selected": active, "aria-controls": `${ctx.baseId}-panel-${value}`, tabIndex: active ? 0 : -1, "data-state": active ? "active" : "inactive", className: cn("pui-tab-trigger", className), onClick: () => ctx.setValue(value), children: [active ? (_jsx("span", { className: "pui-tab-indicator", "aria-hidden": "true" })) : null, _jsx("span", { className: "pui-tab-label", children: children })] }));
}
export function TabsContent({ value, children, className, }) {
    const ctx = useContext(TabsContext);
    if (!ctx)
        throw new Error("TabsContent must be used inside Tabs");
    if (ctx.value !== value)
        return null;
    return (_jsx("div", { "data-slot": "tabs-content", role: "tabpanel", id: `${ctx.baseId}-panel-${value}`, "aria-labelledby": `${ctx.baseId}-tab-${value}`, className: cn("pui-tab-panel", className), children: children }));
}
