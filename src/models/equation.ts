import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Equation content in KaTeX format. Present when type is "equation". */
export type Equation = {
  /** The LaTeX equation expression. */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const equationSchema: Schema<Equation> = s.object<Equation>(
  {
    expression: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
