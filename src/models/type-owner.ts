import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeOwner = {
  Workspace: "workspace",
  User: "user",
} as const;
export type TypeOwner = (typeof TypeOwner)[keyof typeof TypeOwner] | (string & {});

export const typeOwnerSchema: EnumSchema<TypeOwner> = s.enumOf<TypeOwner>(TypeOwner);
