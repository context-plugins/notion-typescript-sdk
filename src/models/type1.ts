import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type1 = {
  Paragraph: "paragraph",
  Heading1: "heading_1",
  Heading2: "heading_2",
  Heading3: "heading_3",
  BulletedListItem: "bulleted_list_item",
  NumberedListItem: "numbered_list_item",
  ToDo: "to_do",
  Toggle: "toggle",
  ChildPage: "child_page",
  ChildDatabase: "child_database",
  Embed: "embed",
  Image: "image",
  Video: "video",
  File: "file",
  Pdf: "pdf",
  Bookmark: "bookmark",
  Callout: "callout",
  Quote: "quote",
  Equation: "equation",
  Divider: "divider",
  TableOfContents: "table_of_contents",
  ColumnList: "column_list",
  Column: "column",
  LinkPreview: "link_preview",
  SyncedBlock: "synced_block",
  Template: "template",
  LinkToPage: "link_to_page",
  Table: "table",
  TableRow: "table_row",
  Code: "code",
  Audio: "audio",
  Breadcrumb: "breadcrumb",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
