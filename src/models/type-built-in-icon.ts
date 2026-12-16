import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "icon". */
export const TypeBuiltInIcon = {
  Icon: "icon",
} as const;
export type TypeBuiltInIcon = (typeof TypeBuiltInIcon)[keyof typeof TypeBuiltInIcon] | (string & {});

export const typeBuiltInIconSchema: EnumSchema<TypeBuiltInIcon> = s.enumOf<TypeBuiltInIcon>(TypeBuiltInIcon);
