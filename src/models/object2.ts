import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "user". */
export const Object2 = {
  User: "user",
} as const;
export type Object2 = (typeof Object2)[keyof typeof Object2] | (string & {});

export const object2Schema: EnumSchema<Object2> = s.enumOf<Object2>(Object2);
