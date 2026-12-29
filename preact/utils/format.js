export function formatNumber(value, locale = "ro-RO", options = {}) {
    return new Intl.NumberFormat(locale, options).format(value);
}
export function formatCurrency(value, currency = "RON", locale = "ro-RO", options = {}) {
    return formatNumber(value, locale, {
        ...options,
        style: "currency",
        currency,
    });
}
export function formatPercent(value, locale = "ro-RO", options = { maximumFractionDigits: 1 }) {
    return formatNumber(value, locale, { ...options, style: "percent" });
}
