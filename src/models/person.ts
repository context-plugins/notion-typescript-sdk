import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Person-specific information. Only present when type is "person". */
export type Person = {
  /** Email address of the person. */
  email?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const personProperties: s.Shape<Person> = {
  email: s.optional(s.string()),
};

export const personInternalSchema: Schema<Person> = s.object<Person>(personProperties, {
  additionalProperties: s.json(),
});

export const personSchema: Schema<Person> = s.lazySchema(() =>
  s.object<Person>(
    {
      ...personProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
