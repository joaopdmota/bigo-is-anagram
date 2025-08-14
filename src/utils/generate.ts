function randInt(max: number) {
    return (Math.random() * max) | 0;
}

export function makePairs(size: number, runs: number, mixed = true): [string, string][] {
  const pairs: [string, string][] = new Array(runs);
  for (let i = 0; i < runs; i++) {
    const isAnagram = mixed ? (i % 2 === 0) : true; 
    pairs[i] = makePair(size, isAnagram);
  }
  return pairs;
}

export function makePair(len: number, isAnagram: boolean): [string, string] {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const arr = Array.from({ length: len }, () => letters[randInt(letters.length)]);
    const s = arr.join("");
    const tArr = arr.slice().sort(() => Math.random() - 0.5);
    if (!isAnagram) {
        const pos = randInt(len);
        let ch = tArr[pos];
        tArr[pos] = ch === "a" ? "b" : "a";
    }
    return [s, tArr.join("")];
}