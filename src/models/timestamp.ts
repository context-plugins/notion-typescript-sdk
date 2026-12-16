import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The timestamp to sort by. Possible values are created_time or last_edited_time. */
export const Timestamp = {
  CreatedTime: "created_time",
  LastEditedTime: "last_edited_time",
} as const;
export type Timestamp = (typeof Timestamp)[keyof typeof Timestamp] | (string & {});

export const timestampSchema: EnumSchema<Timestamp> = s.enumOf<Timestamp>(Timestamp);
