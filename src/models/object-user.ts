import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "user" for user objects. */
export const ObjectUser = {
  User: "user",
} as const;
export type ObjectUser = (typeof ObjectUser)[keyof typeof ObjectUser] | (string & {});

export const objectUserSchema: EnumSchema<ObjectUser> = s.enumOf<ObjectUser>(ObjectUser);
