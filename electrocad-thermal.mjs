// AdigunElectroCAD @ 37add1103ff1146a39bd0e8f99eb82c0db34da5c
// src/simulation/thermalOverload.ts
export const coldThermalOverload = ()=>({
        level: 0,
        tripped: false,
        resetPrevious: false
    });
function thermalTarget(currentA, p) {
    for (const [name, value] of Object.entries(p))if (!Number.isFinite(value)) throw new Error(`${name} must be finite.`);
    if (p.settingA <= 0 || p.overloadFactor < 1 || p.heatingTimeSeconds <= 0 || p.coolingTimeSeconds <= 0) throw new Error("Thermal setting and time constants must be positive; overload factor must be at least one.");
    if (p.resetLevel < 0 || p.resetLevel >= 1) throw new Error("Thermal reset level must be in [0, 1).");
    if (!Number.isFinite(currentA) || currentA < 0) throw new Error("RMS load current must be finite and non-negative.");
    const ratio = currentA / p.settingA / p.overloadFactor;
    const target = ratio * ratio;
    if (!Number.isFinite(target)) throw new Error("Thermal current ratio exceeds the supported numerical range.");
    return target;
}
function validateState(state) {
    if (!Number.isFinite(state.level) || state.level < 0) throw new Error("Retained thermal level must be finite and non-negative.");
    if (typeof state.tripped !== "boolean" || typeof state.resetPrevious !== "boolean") throw new Error("Thermal trip and reset memory must be Boolean.");
}
export function secondsUntilThermalTrip(state, currentA, p) {
    validateState(state);
    const target = thermalTarget(currentA, p);
    if (state.tripped) return Infinity;
    if (state.level >= 1) return 0;
    if (target <= 1) return Infinity;
    return p.heatingTimeSeconds * Math.log1p((1 - state.level) / (target - 1));
}
export function advanceThermalOverload(state, currentA, deltaSeconds, reset, p) {
    validateState(state);
    const target = thermalTarget(currentA, p);
    if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) throw new Error("Thermal time step must be finite and non-negative.");
    if (typeof reset !== "boolean") throw new Error("Thermal reset command must be Boolean.");
    const acceptedReset = reset && !state.resetPrevious && state.level <= p.resetLevel && currentA === 0;
    const start = {
        ...state,
        tripped: acceptedReset ? false : state.tripped
    };
    const timeConstant = currentA === 0 ? p.coolingTimeSeconds : p.heatingTimeSeconds;
    let level = state.level + (target - state.level) * -Math.expm1(-deltaSeconds / timeConstant);
    if (state.level < 1 && target <= 1) level = Math.min(level, 1 - Number.EPSILON);
    const tripTime = secondsUntilThermalTrip(start, currentA, p);
    const timeTolerance = 8 * Number.EPSILON * Math.max(1, deltaSeconds);
    return {
        level,
        tripped: start.tripped || tripTime <= deltaSeconds + timeTolerance,
        resetPrevious: reset
    };
}

// src/simulation/overloadCurrent.ts
export function traceOverloadCurrents(graph, overloads, loads, unsupportedTransferNodes = []) {
    const reachable = (start, omitted)=>{
        const seen = new Set([
            start
        ]);
        const queue = [
            start
        ];
        for(let index = 0; index < queue.length; index++){
            const node = queue[index], edges = graph.get(node) ?? [];
            const skip = omitted?.input === node ? edges.lastIndexOf(omitted.output) : -1;
            for(let i = 0; i < edges.length; i++)if (i !== skip && !seen.has(edges[i])) {
                seen.add(edges[i]);
                queue.push(edges[i]);
            }
        }
        return seen;
    };
    const reachCache = new Map();
    const reach = (start)=>{
        if (!reachCache.has(start)) reachCache.set(start, reachable(start));
        return reachCache.get(start);
    };
    return new Map(overloads.map((overload)=>{
        const phaseCurrentsA = overload.poles.map(()=>0);
        const errors = new Set();
        for (const load of loads)for (const feed of load.feeds){
            const fromSource = reach(feed.source);
            if (!fromSource.has(feed.terminal)) continue;
            overload.poles.forEach((pole, index)=>{
                if (!fromSource.has(pole.input) || !reach(pole.output).has(feed.terminal)) return;
                if (!(graph.get(pole.input) ?? []).includes(pole.output)) return;
                if (reachable(feed.source, pole).has(feed.terminal)) {
                    errors.add(`Parallel or bypassed power path to ${load.reference}; relay current division is not modeled.`);
                } else if (unsupportedTransferNodes.some((node)=>fromSource.has(node) && reach(node).has(feed.terminal))) {
                    errors.add(`Unsupported power conversion on the feeder to ${load.reference}; nominal relay current is unavailable.`);
                } else if (!Number.isFinite(load.currentA) || load.currentA < 0) {
                    errors.add(load.error ?? `Invalid nominal load current at ${load.reference}.`);
                } else {
                    phaseCurrentsA[index] += load.currentA;
                    if (!Number.isFinite(phaseCurrentsA[index])) errors.add("Summed load current exceeds the supported numerical range.");
                }
            });
        }
        const error = errors.size ? [
            ...errors
        ].sort().join(" ") : undefined;
        return [
            overload.id,
            {
                phaseCurrentsA: error ? [] : phaseCurrentsA,
                currentA: error ? 0 : Math.max(0, ...phaseCurrentsA),
                ...error ? {
                    error
                } : {}
            }
        ];
    }));
}
