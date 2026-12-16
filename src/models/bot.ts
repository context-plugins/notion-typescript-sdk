import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ownerSchema, type Owner } from "./owner.js";

/** Bot-specific information. Only present when type is "bot". */
export type Bot = {
  /** Information about the bot's owner. */
  owner?: Owner;
  /** The name of the workspace the bot belongs to. */
  workspaceName?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const botSchema: Schema<Bot> = s.object<Bot>(
  {
    owner: s.optional(s.lazy(() => ownerSchema)),
    workspaceName: s.optionalNullable(s.string()),
    _keysMap: {
      workspaceName: "workspace_name",
    },
  },
  { additionalProperties: s.json() },
);
