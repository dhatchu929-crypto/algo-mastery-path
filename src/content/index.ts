import type { Topic, UnitInfo } from "./types";
import { unit1 } from "./unit1";
import { unit2 } from "./unit2";
import { unit3 } from "./unit3";
import { unit4 } from "./unit4";
import { unit5 } from "./unit5";

export type { Topic, UnitInfo };

export const COURSE_NAME = "DESIGN AND ANALYSIS OF ALGORITHMS";

export const allTopics: Topic[] = [...unit1, ...unit2, ...unit3, ...unit4, ...unit5];

export const topicsByUnit: Record<number, Topic[]> = {
  1: unit1,
  2: unit2,
  3: unit3,
  4: unit4,
  5: unit5,
};

export const units: UnitInfo[] = [
  {
    id: 1,
    title: "Introduction and Analysis Framework",
    short: "Foundations",
    summary:
      "Algorithm fundamentals, the analysis framework, asymptotic notation and recurrence solving techniques.",
    syllabus: unit1.map((t) => t.title),
  },
  {
    id: 2,
    title: "Divide and Conquer",
    short: "Divide & Conquer",
    summary:
      "Splitting problems into smaller copies: searching, sorting, matrix multiplication and geometric problems.",
    syllabus: unit2.map((t) => t.title),
  },
  {
    id: 3,
    title: "Greedy and Dynamic Programming",
    short: "Greedy & DP",
    summary:
      "Greedy choices, the principle of optimality, shortest paths, sequence alignment and optimal search trees.",
    syllabus: unit3.map((t) => t.title),
  },
  {
    id: 4,
    title: "Backtracking and Branch and Bound",
    short: "Backtracking & B&B",
    summary:
      "Systematic search of state-space trees, with pruning for feasibility and for optimality.",
    syllabus: unit4.map((t) => t.title),
  },
  {
    id: 5,
    title: "Complexity Classes and Approximation",
    short: "NP & Approximation",
    summary:
      "P, NP, NP-completeness, reductions and provably near-optimal algorithms for hard problems.",
    syllabus: unit5.map((t) => t.title),
  },
];

export function getUnit(id: number): UnitInfo | undefined {
  return units.find((u) => u.id === id);
}

export function getTopic(unit: number, slug: string): Topic | undefined {
  return (topicsByUnit[unit] ?? []).find((t) => t.slug === slug);
}
