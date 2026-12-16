import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "comment" for comment objects. */
export const ObjectComment = {
  Comment: "comment",
} as const;
export type ObjectComment = (typeof ObjectComment)[keyof typeof ObjectComment] | (string & {});

export const objectCommentSchema: EnumSchema<ObjectComment> = s.enumOf<ObjectComment>(ObjectComment);
