export function formatNs(ns: number) {
    return `${(ns / 1e6).toFixed(3)} ms`;
}
