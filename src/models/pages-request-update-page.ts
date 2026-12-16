import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "./external-file.js";
import {
  iconPagesRequestOneOfInternalSchema,
  iconPagesRequestOneOfSchema,
  type IconPagesRequestOneOf,
} from "./unions/icon-pages-request-one-of.js";

export type PagesRequestUpdatePage = {
  /** Property values to update. */
  properties?: Record<string, unknown>;
  /** Set to true to archive (trash) the page. */
  archived?: boolean;
  /** Page icon to set. */
  icon?: IconPagesRequestOneOf | null;
  /** Page cover image to set or remove. */
  cover?: ExternalFile | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pagesRequestUpdatePageProperties: s.Shape<PagesRequestUpdatePage> = {
  properties: s.optional(s.record(s.string(), s.unknown())),
  archived: s.optional(s.boolean()),
  icon: s.optionalNullable(s.lazy(() => iconPagesRequestOneOfInternalSchema)),
  cover: s.optionalNullable(s.lazy(() => externalFileInternalSchema)),
};

export const pagesRequestUpdatePageInternalSchema: Schema<PagesRequestUpdatePage> =
  s.object<PagesRequestUpdatePage>(pagesRequestUpdatePageProperties, { additionalProperties: s.json() });

export const pagesRequestUpdatePageSchema: Schema<PagesRequestUpdatePage> = s.lazySchema(() =>
  s.object<PagesRequestUpdatePage>(
    {
      ...pagesRequestUpdatePageProperties,
      icon: s.optionalNullable(s.lazy(() => iconPagesRequestOneOfSchema)),
      cover: s.optionalNullable(s.lazy(() => externalFileSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
