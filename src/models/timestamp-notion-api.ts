import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The timestamp to sort by. */
export const TimestampNotionApi = {
  LastEditedTime: "last_edited_time",
} as const;
export type TimestampNotionApi = (typeof TimestampNotionApi)[keyof typeof TimestampNotionApi] | (string & {});

export const timestampNotionApiSchema: EnumSchema<TimestampNotionApi> =
  s.enumOf<TimestampNotionApi>(TimestampNotionApi);
