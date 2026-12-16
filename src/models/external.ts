import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** External file details. Present when type is "external". */
export type External = {
  /** The URL of the externally hosted file. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const externalProperties: s.Shape<External> = {
  url: s.optional(s.string()),
};

export const externalInternalSchema: Schema<External> = s.object<External>(externalProperties, {
  additionalProperties: s.json(),
});

export const externalSchema: Schema<External> = s.lazySchema(() =>
  s.object<External>(
    {
      ...externalProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
