// Types for survey-questions.js. That file stays plain JS so tests/survey.test.mjs can import it
// directly and prove it matches apps-script/Code.gs.
export type QuestionType = "radio" | "multi" | "urls" | "text";

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  hint?: string;
  optional?: boolean;
  /** multi: maximum choices. text: maximum characters. */
  max?: number;
  /** radio / multi: [value, label, optional price tag] */
  options?: [string, string, string?][];
  /** urls: [field name, label] */
  fields?: [string, string][];
}

export type Answers = Record<string, string | string[] | boolean | undefined>;

export const QUESTIONS: Question[];
export function applies(id: string, answers: Answers): boolean;
export function normaliseInstagram(value: unknown): string | null;
