import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "error" for error responses. */
export const ObjectError = {
  Error: "error",
} as const;
export type ObjectError = (typeof ObjectError)[keyof typeof ObjectError] | (string & {});

export const objectErrorSchema: EnumSchema<ObjectError> = s.enumOf<ObjectError>(ObjectError);
