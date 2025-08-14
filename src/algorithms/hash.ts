// O(n) time complexity
export function isAnagramHashMap(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const freq: Record<string, number> = Object.create(null);
    for (const ch of s) freq[ch] = (freq[ch] ?? 0) + 1;
    for (const ch of t) {
        if (!freq[ch]) return false;
        freq[ch]--;
    }
    return true;
}