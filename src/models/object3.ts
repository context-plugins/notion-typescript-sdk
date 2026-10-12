import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "error" for error responses. */
export const Object3 = {
  Error: "error",
} as const;
export type Object3 = (typeof Object3)[keyof typeof Object3] | (string & {});

export const object3Schema: EnumSchema<Object3> = s.enumOf<Object3>(Object3);
