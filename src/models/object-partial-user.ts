import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "user". */
export const ObjectPartialUser = {
  User: "user",
} as const;
export type ObjectPartialUser = (typeof ObjectPartialUser)[keyof typeof ObjectPartialUser] | (string & {});

export const objectPartialUserSchema: EnumSchema<ObjectPartialUser> =
  s.enumOf<ObjectPartialUser>(ObjectPartialUser);
