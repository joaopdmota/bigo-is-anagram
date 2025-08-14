const { formatNs } = require("./src/utils/format");
const { isAnagramHashMap } = require("./src/algorithms/hash");
const { isAnagramBruteForce } = require("./src/algorithms/bruteForce");
const { nowNs } = require("./src/utils/timer");
const { makePairs } = require("./src/utils/generate");
const { bench } = require("./src/bench/bench");

(function main() {
     const inputSizes = [10, 50, 100, 200, 500, 1000, 2000, 5000];
    const executionsPerSize = 2000;
    const benchmarkResults: any[] = [];

    for (const inputSize of inputSizes) {
        const anagrams = makePairs(inputSize, executionsPerSize);
        const hashMapMetrics = bench(isAnagramHashMap, anagrams);
        const bruteForceMetrics = bench(isAnagramBruteForce, anagrams);

        benchmarkResults.push({
            inputSize,
            hashMap_avgNs: hashMapMetrics.avg,
            bruteForce_avgNs: bruteForceMetrics.avg,
            hashMap_p95Ns: hashMapMetrics.p95,
            bruteForce_p95Ns: bruteForceMetrics.p95,
        });
    }

    console.log("\nBenchmark: isAnagram — HashMap vs Brute Force");
    console.log("--------------------------------------------------------------");
    console.table(
        benchmarkResults.map(r => ({
            "n": r.inputSize,
            "HashMap AVG": formatNs(r.hashMap_avgNs),
            "BruteForce AVG": formatNs(r.bruteForce_avgNs),
            "HashMap p95": formatNs(r.hashMap_p95Ns),
            "BruteForce p95": formatNs(r.bruteForce_p95Ns),
        }))
    );
})();
