import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of user. "person" for human workspace members, "bot" for API integrations. */
export const TypeNotionApiPerson = {
  Person: "person",
  Bot: "bot",
} as const;
export type TypeNotionApiPerson =
  | (typeof TypeNotionApiPerson)[keyof typeof TypeNotionApiPerson]
  | (string & {});

export const typeNotionApiPersonSchema: EnumSchema<TypeNotionApiPerson> =
  s.enumOf<TypeNotionApiPerson>(TypeNotionApiPerson);
