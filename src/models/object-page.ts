import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "page" for page objects. */
export const ObjectPage = {
  Page: "page",
} as const;
export type ObjectPage = (typeof ObjectPage)[keyof typeof ObjectPage] | (string & {});

export const objectPageSchema: EnumSchema<ObjectPage> = s.enumOf<ObjectPage>(ObjectPage);
