// O(n^2) time complexity
export function isAnagramBruteForce(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const sCopy = Array.from(s);
    const tArray = Array.from(t);
    for (let i = 0; i < tArray.length; i++) {
        const idx = sCopy.indexOf(tArray[i]);
        if (idx >= 0) sCopy.splice(idx, 1);
        else return false;
    }
    return sCopy.length === 0;
}
