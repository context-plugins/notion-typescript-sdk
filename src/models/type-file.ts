import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of file hosting. */
export const TypeFile = {
  File: "file",
  External: "external",
} as const;
export type TypeFile = (typeof TypeFile)[keyof typeof TypeFile] | (string & {});

export const typeFileSchema: EnumSchema<TypeFile> = s.enumOf<TypeFile>(TypeFile);
