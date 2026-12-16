import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "external". */
export const TypeExternalFile = {
  External: "external",
} as const;
export type TypeExternalFile = (typeof TypeExternalFile)[keyof typeof TypeExternalFile] | (string & {});

export const typeExternalFileSchema: EnumSchema<TypeExternalFile> =
  s.enumOf<TypeExternalFile>(TypeExternalFile);
