export function nowNs(): bigint {
    return process.hrtime.bigint();
}