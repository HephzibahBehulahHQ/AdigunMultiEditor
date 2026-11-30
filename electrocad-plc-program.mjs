// AdigunElectroCAD src/simulation/plcProgram.ts at 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
export const PLC_REGISTER_COUNT = 8;
export const PLC_MEMORY_COUNT = 8;
export const plcNumericOperations = [
    "MOV",
    "ADD",
    "SUB",
    "MUL",
    "DIV"
];
export const isPlcNumericOperation = (value)=>plcNumericOperations.some((operation)=>operation === value);
const validNumber = (value)=>Number.isFinite(value) && Math.abs(value) <= Number.MAX_SAFE_INTEGER;
const registerIndex = (address)=>/^D[0-7]$/.test(address) ? Number(address.slice(1)) : -1;
const comparisons = [
    "GT",
    "GE",
    "LT",
    "LE",
    "EQ",
    "NE"
];
const isComparison = (operation)=>comparisons.some((comparison)=>comparison === operation);
const analogAddress = (operand)=>operand === "AI0" || operand === "AI1";
const comparisonError = "Comparisons require AI0, AI1 or D0–D7 and a numeric operand; direct analog thresholds must be integer raw values in 0–27648.";
export function evaluatePlcComparison(operation, leftOperand, rightOperand, left, right) {
    const directRawThreshold = analogAddress(leftOperand) && !analogAddress(rightOperand) && registerIndex(rightOperand) < 0;
    if (!analogAddress(leftOperand) && registerIndex(leftOperand) < 0 || !validNumber(left) || !validNumber(right) || directRawThreshold && (!Number.isInteger(right) || right < 0 || right > 27648)) return comparisonError;
    return operation === "GT" ? left > right : operation === "GE" ? left >= right : operation === "LT" ? left < right : operation === "LE" ? left <= right : operation === "EQ" ? left === right : left !== right;
}
export function readPlcNumericOperand(operand, registers, analogInput0, analogInput1) {
    const index = registerIndex(operand);
    if (index >= 0) return registers[index];
    if (operand === "AI0" || operand === "AI1") {
        const value = operand === "AI0" ? analogInput0 : analogInput1;
        return Number.isInteger(value) && value >= 0 && value <= 27648 ? value : NaN;
    }
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(operand) ? Number(operand) : NaN;
}
export function calculatePlcNumber(operation, left, right) {
    if (!validNumber(left) || !validNumber(right) || operation === "DIV" && right === 0) return "Invalid numeric operand or division by zero.";
    const value = operation === "MOV" ? left : operation === "ADD" ? left + right : operation === "SUB" ? left - right : operation === "MUL" ? left * right : left / right;
    return validNumber(value) ? value : "Numeric result exceeds the safe numeric range.";
}
export function scanPlcProgram(program, inputA, inputB, previousOutput, analogInput0 = 0, previousRegisters, previousInputs = [], previousTimers, deltaSeconds = 0.1, previousMemory, previousOutput1 = false, analogInput1 = 0) {
    const instructions = program.split(/[;\n]/).map((line)=>line.trim().toUpperCase()).filter(Boolean);
    const fail = (error)=>({
            ok: false,
            output: false,
            error
        });
    if (!instructions.length || instructions.length > 32) return fail("Program requires 1–32 instructions.");
    let accumulator;
    let output = previousOutput;
    let output1 = previousOutput1;
    let assigned = false;
    let assignedOutput1 = false;
    const stack = [];
    const registers = Array.from({
        length: PLC_REGISTER_COUNT
    }, (_, index)=>previousRegisters?.[index] ?? 0);
    const memory = Array.from({
        length: PLC_MEMORY_COUNT
    }, (_, index)=>previousMemory?.[index] ?? false);
    let usesRegisters = previousRegisters !== undefined;
    let usesMemory = previousMemory !== undefined;
    let usesTimers = previousTimers !== undefined;
    const timers = Object.fromEntries([
        0,
        1,
        2,
        3
    ].map((index)=>{
        const timer = previousTimers?.[`T${index}`];
        return [
            `T${index}`,
            {
                elapsedSeconds: timer?.elapsedSeconds ?? 0,
                done: timer?.done ?? false
            }
        ];
    }));
    const usedTimerCoils = new Set();
    const readNumber = (operand)=>{
        if (registerIndex(operand) >= 0) usesRegisters = true;
        return readPlcNumericOperand(operand, registers, analogInput0, analogInput1);
    };
    if (!registers.every(validNumber)) return fail("Register state must contain finite numbers within the safe numeric range.");
    if (previousMemory && (previousMemory.length !== PLC_MEMORY_COUNT || previousMemory.some((value)=>typeof value !== "boolean")) || !memory.every((value)=>typeof value === "boolean")) return fail("Memory state must contain eight Boolean values.");
    if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0 || Object.values(timers).some((timer)=>!validNumber(timer.elapsedSeconds) || timer.elapsedSeconds < 0 || typeof timer.done !== "boolean")) return fail("Timer state and scan time step must be finite and non-negative.");
    for (const instruction of instructions){
        const parts = instruction.split(/\s+/);
        const [operation, address] = parts;
        if ([
            "PUSH",
            "ANDPOP",
            "ORPOP",
            "XORPOP"
        ].includes(operation)) {
            if (parts.length !== 1 || accumulator === undefined) return fail("Branch instructions require a Boolean accumulator and no operands.");
            if (operation === "PUSH") {
                if (stack.length >= 8) return fail("Boolean branch nesting exceeds eight levels.");
                stack.push(accumulator);
            } else {
                const saved = stack.pop();
                if (saved === undefined) return fail("Boolean branch stack is empty.");
                accumulator = operation === "ANDPOP" ? saved && accumulator : operation === "ORPOP" ? saved || accumulator : saved !== accumulator;
            }
            continue;
        }
        if (isPlcNumericOperation(operation)) {
            const move = operation === "MOV";
            const destination = registerIndex(parts[move ? 2 : 3] ?? "");
            if (parts.length !== (move ? 3 : 4) || destination < 0) return fail("Numeric instructions require MOV source D0–D7 or ADD/SUB/MUL/DIV left right D0–D7.");
            const left = readNumber(address);
            const right = move ? 0 : readNumber(parts[2]);
            const value = calculatePlcNumber(operation, left, right);
            if (typeof value === "string") return fail(value);
            registers[destination] = value;
            usesRegisters = true;
            continue;
        }
        if (isComparison(operation)) {
            if (parts.length !== 3) return fail(comparisonError);
            const result = evaluatePlcComparison(operation, address, parts[2], readNumber(address), readNumber(parts[2]));
            if (typeof result === "string") return fail(result);
            accumulator = result;
            continue;
        }
        if (operation === "TON") {
            const preset = Number(parts[2]);
            if (parts.length !== 3 || !/^T[0-3]$/.test(address ?? "") || !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(parts[2] ?? "") || !validNumber(preset) || preset < 0 || accumulator === undefined || usedTimerCoils.has(address)) return fail("TON requires an initialized Boolean condition, a unique T0–T3 timer, and a non-negative preset in seconds.");
            usesTimers = true;
            usedTimerCoils.add(address);
            const previous = timers[address].elapsedSeconds;
            const elapsedSeconds = accumulator ? Math.round((previous + deltaSeconds) * 1e9) / 1e9 : 0;
            if (!validNumber(elapsedSeconds)) return fail("Timer elapsed time exceeds the safe numeric range.");
            timers[address] = {
                elapsedSeconds,
                done: accumulator && elapsedSeconds >= preset
            };
            continue;
        }
        if (parts.length !== 2) return fail(`Expected operation and address: ${instruction}`);
        if ([
            "LDP",
            "LDF",
            "ANDP",
            "ANDF",
            "ORP",
            "ORF",
            "XORP",
            "XORF"
        ].includes(operation)) {
            if (![
                "I0",
                "I1"
            ].includes(address)) return fail("Edge contacts require I0 or I1.");
            const current = address === "I0" ? inputA : inputB;
            const previous = previousInputs[address === "I0" ? 0 : 1] === true;
            const pulse = operation.endsWith("P") ? current && !previous : previous && !current;
            if (operation.startsWith("LD")) accumulator = pulse;
            else {
                if (accumulator === undefined) return fail("Logic instructions require a preceding LD/LDN.");
                accumulator = operation.startsWith("AND") ? accumulator && pulse : operation.startsWith("OR") ? accumulator || pulse : accumulator !== pulse;
            }
            continue;
        }
        if ([
            "OUT",
            "SET",
            "RESET"
        ].includes(operation)) {
            if (accumulator === undefined || ![
                "Q0",
                "Q1"
            ].includes(address) && !/^M[0-7]$/.test(address ?? "")) return fail("Output instructions require Q0, Q1 or M0–M7 and a preceding LD/LDN.");
            if (address === "Q0" || address === "Q1") {
                if (address === "Q0") {
                    output = operation === "OUT" ? accumulator : operation === "SET" ? output || accumulator : output && !accumulator;
                    assigned = true;
                } else {
                    output1 = operation === "OUT" ? accumulator : operation === "SET" ? output1 || accumulator : output1 && !accumulator;
                    assignedOutput1 = true;
                }
            } else {
                const index = Number(address.slice(1));
                memory[index] = operation === "OUT" ? accumulator : operation === "SET" ? memory[index] || accumulator : memory[index] && !accumulator;
                usesMemory = true;
            }
            continue;
        }
        if (![
            "LD",
            "LDN",
            "AND",
            "ANDN",
            "OR",
            "ORN",
            "XOR",
            "XORN"
        ].includes(operation)) return fail(`Unsupported operation: ${operation}`);
        if (![
            "I0",
            "I1",
            "Q0",
            "Q1",
            "T0",
            "T1",
            "T2",
            "T3"
        ].includes(address) && !/^M[0-7]$/.test(address ?? "")) return fail(`Unsupported address: ${address}`);
        const value = address === "I0" ? inputA : address === "I1" ? inputB : address === "Q0" ? output : address === "Q1" ? output1 : address?.startsWith("T") ? timers[address].done : memory[Number(address?.slice(1))];
        if (address?.startsWith("T")) usesTimers = true;
        if (address?.startsWith("M")) usesMemory = true;
        if (operation === "LD" || operation === "LDN") accumulator = operation === "LD" ? value : !value;
        else {
            if (accumulator === undefined) return fail("Logic instructions require a preceding LD/LDN.");
            if (operation === "AND") accumulator = accumulator && value;
            if (operation === "ANDN") accumulator = accumulator && !value;
            if (operation === "OR") accumulator = accumulator || value;
            if (operation === "ORN") accumulator = accumulator || !value;
            if (operation === "XOR") accumulator = accumulator !== value;
            if (operation === "XORN") accumulator = accumulator !== !value;
        }
    }
    if (stack.length) return fail("Boolean branch stack is not balanced.");
    return assigned || assignedOutput1 ? {
        ok: true,
        output,
        ...assignedOutput1 ? {
            output1
        } : {},
        ...usesRegisters ? {
            registers
        } : {},
        ...usesMemory ? {
            memory
        } : {},
        ...usesTimers ? {
            timers
        } : {}
    } : fail("Program must assign Q0 or Q1.");
}
