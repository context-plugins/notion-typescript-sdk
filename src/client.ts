import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Blocks } from "./resources/blocks.js";
import { Comments } from "./resources/comments.js";
import { Databases } from "./resources/databases.js";
import { Pages } from "./resources/pages.js";
import { Search } from "./resources/search.js";
import { Users } from "./resources/users.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The Notion API allows developers to integrate with Notion workspaces programmatically. Build
 * integrations that connect Notion with other tools, automate workflows, and manage workspace
 * content including pages, databases, blocks, users, comments, and search. Notion is an all-in-one
 * workspace that combines notes, tasks, wikis, and databases into a flexible, collaborative
 * platform.
 */
export class NotionApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #blocks?: Blocks;
  #comments?: Comments;
  #databases?: Databases;
  #pages?: Pages;
  #search?: Search;
  #users?: Users;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "NOTION_API_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "NotionApiClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Blocks are the fundamental units of content in Notion. Every page is composed of blocks, which
   * can be paragraphs, headings, images, tables, lists, and many other types. Blocks can have
   * children, forming a tree structure. Use these endpoints to retrieve, update, delete blocks and
   * manage block children.
   */
  get blocks(): Blocks {
    return (this.#blocks ??= new Blocks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Comments allow integrations to read and create comments on pages and blocks within Notion.
   * Comments support rich text content and are associated with discussion threads.
   */
  get comments(): Comments {
    return (this.#comments ??= new Comments(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Databases are collections of Notion pages organized with a shared schema of properties. Each
   * database defines columns (properties) that all its pages share. Databases support filtering,
   * sorting, and querying. Use these endpoints to create, retrieve, update, and query databases.
   */
  get databases(): Databases {
    return (this.#databases ??= new Databases(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Pages represent documents in Notion workspaces. They can exist as standalone pages or as
   * entries within a database. Pages contain properties (metadata) and content composed of blocks.
   * Use these endpoints to create, retrieve, update, archive, and manage page properties and
   * content.
   */
  get pages(): Pages {
    return (this.#pages ??= new Pages(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Search allows querying across all pages and databases that the integration has access to.
   * Results can be filtered by object type and sorted by relevance or last edited time.
   */
  get search(): Search {
    return (this.#search ??= new Search(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Users represent people or bots in a Notion workspace. Person users are human members of the
   * workspace, while bot users represent API integrations. Use these endpoints to list users,
   * retrieve specific users, or get information about the current bot integration.
   */
  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }
}
