export function cn(...inputs) {
    return inputs.map(x => x && typeof x === "object" ? x.value : x).filter(Boolean).join(" ");
}
