export type Topic = {
  slug: string;
  unit: number;
  title: string;
  intro: string;
  definition: string;
  explanation: string[];
  keyConcepts: string[];
  steps: string[];
  pseudocode?: string;
  example: { title: string; dryRun: string[] };
  time: string;
  space: string;
  important: string[];
  mistakes: string[];
  practice: string[];
};

export type UnitInfo = {
  id: number;
  title: string;
  short: string;
  summary: string;
  syllabus: string[];
};
