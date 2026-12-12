import type { Track } from "./types";
import {
  coefficientsForTrack,
  type CoeffRow,
} from "./content/curriculum";

export type SimLevel = "1bac" | "2bac" | "baclibre";

export type SimWeights = {
  cc: number;
  regional: number;
  national: number;
};

/**
 * Moroccan weighting used by the simulator.
 * - 1ère Bac: 25 % contrôle continu + 75 % régional.
 * - 2ème Bac: 25 % contrôle continu + 25 % régional + 50 % national.
 * - Bac Libre: 50 % régional + 50 % national.
 */
export function weightsFor(level: SimLevel): SimWeights {
  if (level === "1bac") return { cc: 0.25, regional: 0.75, national: 0 };
  if (level === "baclibre") return { cc: 0, regional: 0.5, national: 0.5 };
  return { cc: 0.25, regional: 0.25, national: 0.5 };
}

export function rowKey(row: CoeffRow, index: number): string {
  return `${row.subject}-${index}`;
}

export type Scores = Record<string, string>;

function toNumber(value: string | undefined): number | null {
  if (value === undefined || value.trim() === "") return null;
  const n = Number(value.replace(",", "."));
  if (!Number.isFinite(n)) return null;
  return Math.min(20, Math.max(0, n));
}

export function averageOf(rows: CoeffRow[], scores: Scores): number | null {
  if (rows.length === 0) return null;
  let sum = 0;
  let coeffs = 0;
  rows.forEach((row, index) => {
    // Missing grades count as 10/20 in the projection.
    const value = toNumber(scores[rowKey(row, index)]) ?? 10;
    sum += value * row.coeff;
    coeffs += row.coeff;
  });
  if (coeffs === 0) return null;
  return sum / coeffs;
}

export function filledCount(rows: CoeffRow[], scores: Scores): number {
  return rows.filter((row, index) => toNumber(scores[rowKey(row, index)]) !== null)
    .length;
}

export function projectedAverage(
  level: SimLevel,
  track: Track,
  cc: string,
  regional: Scores,
  national: Scores
): number {
  const tc = coefficientsForTrack(track);
  const weights = weightsFor(level);
  const ccValue = toNumber(cc) ?? 10;
  const regionalValue = (tc ? averageOf(tc.regional, regional) : null) ?? 10;
  const nationalValue = (tc ? averageOf(tc.national, national) : null) ?? 10;
  return (
    ccValue * weights.cc +
    regionalValue * weights.regional +
    nationalValue * weights.national
  );
}

export type RequiredTarget = {
  target: number;
  required: number | null;
  reached: boolean;
  impossible: boolean;
};

/**
 * Required average on the next exam for a target out of 20.
 * Returns null when the level uses no upcoming exam in the model.
 */
export function requiredForTarget(
  level: SimLevel,
  track: Track,
  target: number,
  cc: string,
  regional: Scores,
  national: Scores
): RequiredTarget {
  const tc = coefficientsForTrack(track);
  const weights = weightsFor(level);
  if (!tc) {
    return { target, required: null, reached: false, impossible: false };
  }

  const ccValue = toNumber(cc) ?? 10;
  const regionalValue = averageOf(tc.regional, regional) ?? 10;

  if (level === "2bac") {
    const current = projectedAverage(level, track, cc, regional, national);
    const reached = current >= target;
    const known = ccValue * weights.cc + regionalValue * weights.regional;
    const required = (target - known) / (weights.national || 1);
    return {
      target,
      required: Number.isFinite(required) ? required : null,
      reached,
      impossible: !reached && required > 20,
    };
  }

  if (level === "1bac") {
    const current = projectedAverage(level, track, cc, regional, national);
    const reached = current >= target;
    const known = ccValue * weights.cc;
    const required = (target - known) / (weights.regional || 1);
    return {
      target,
      required: Number.isFinite(required) ? required : null,
      reached,
      impossible: !reached && required > 20,
    };
  }

  // Bac Libre: if the regional score is entered, target the national exam.
  const hasRegional = filledCount(tc.regional, regional) > 0;
  const reached = hasRegional
    ? projectedAverage(level, track, cc, regional, national) >= target
    : false;
  if (!hasRegional) {
    const required = (target - 10 * weights.regional) / (weights.national || 1);
    return {
      target,
      required: Number.isFinite(required) ? required : null,
      reached,
      impossible: !reached && required > 20,
    };
  }
  const required = (target - regionalValue * weights.regional) / (weights.national || 1);
  return {
    target,
    required: Number.isFinite(required) ? required : null,
    reached,
    impossible: !reached && required > 20,
  };
}

export type LeverageItem = {
  key: string;
  row: CoeffRow;
  share: number;
};

export function leverageFor(
  level: SimLevel,
  track: Track,
  limit = 4
): LeverageItem[] {
  const tc = coefficientsForTrack(track);
  if (!tc) return [];
  const weights = weightsFor(level);
  const regionalTotal = tc.regional.reduce((sum, row) => sum + row.coeff, 0);
  const nationalTotal = tc.national.reduce((sum, row) => sum + row.coeff, 0);
  const rows = [
    ...tc.regional.map((row, index) => ({
      key: `r-${rowKey(row, index)}`,
      row,
      weight: weights.regional,
      total: regionalTotal,
    })),
    ...tc.national.map((row, index) => ({
      key: `n-${rowKey(row, index)}`,
      row,
      weight: weights.national,
      total: nationalTotal,
    })),
  ].filter((item) => item.weight > 0);

  return rows
    .map((item) => ({
      key: item.key,
      row: item.row,
      share: item.total ? (item.row.coeff / item.total) * item.weight : 0,
    }))
    .sort((a, b) => b.share - a.share)
    .slice(0, limit);
}

export function mentionFor(average: number): "pass" | "assez" | "bien" | "tres" | "none" {
  if (average >= 16) return "tres";
  if (average >= 14) return "bien";
  if (average >= 12) return "assez";
  if (average >= 10) return "pass";
  return "none";
}
