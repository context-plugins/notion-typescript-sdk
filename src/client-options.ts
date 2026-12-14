import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Notion API uses bearer token authentication. Obtain an integration token from
   * https://www.notion.so/my-integrations. Pass the token in the Authorization header as "Bearer
   * {token}".
   *
   * @remarks
   * Unset, it is read from `NOTION_API_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Notion API Production Server */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
