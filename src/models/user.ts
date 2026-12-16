import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { botSchema, type Bot } from "./bot.js";
import { objectUserSchema, type ObjectUser } from "./object-user.js";
import { personInternalSchema, personSchema, type Person } from "./person.js";
import { typeNotionApiPersonSchema, type TypeNotionApiPerson } from "./type-notion-api-person.js";

/**
 * A User object represents a user in a Notion workspace. Users can be either people (human
 * workspace members) or bots (API integrations). User objects include identifying information such
 * as name, email, and avatar URL.
 */
export type User = {
  /** Always "user" for user objects. */
  object: ObjectUser;
  /** Unique identifier for the user. */
  id: string;
  /** The type of user. "person" for human workspace members, "bot" for API integrations. */
  type?: TypeNotionApiPerson;
  /** Display name of the user. */
  name?: string | null;
  /** URL of the user's avatar image. */
  avatarUrl?: string | null;
  /** Person-specific information. Only present when type is "person". */
  person?: Person;
  /** Bot-specific information. Only present when type is "bot". */
  bot?: Bot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const userProperties: s.Shape<User> = {
  object: objectUserSchema,
  id: s.string(),
  type: s.optional(s.lazy(() => typeNotionApiPersonSchema)),
  name: s.optionalNullable(s.string()),
  avatarUrl: s.optionalNullable(s.string()),
  person: s.optional(s.lazy(() => personInternalSchema)),
  bot: s.optional(s.lazy(() => botSchema)),
  _keysMap: {
    avatarUrl: "avatar_url",
  },
};

export const userInternalSchema: Schema<User> = s.object<User>(userProperties, {
  additionalProperties: s.json(),
});

export const userSchema: Schema<User> = s.lazySchema(() =>
  s.object<User>(
    {
      ...userProperties,
      avatarUrl: s.optionalNullable(s.string().check(s.url())),
      person: s.optional(s.lazy(() => personSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
