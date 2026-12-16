import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeOwnerSchema, type TypeOwner } from "./type-owner.js";

/** Information about the bot's owner. */
export type Owner = {
  type?: TypeOwner;
  /** Whether the bot is owned by the workspace. */
  workspace?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerSchema: Schema<Owner> = s.object<Owner>(
  {
    type: s.optional(s.lazy(() => typeOwnerSchema)),
    workspace: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
