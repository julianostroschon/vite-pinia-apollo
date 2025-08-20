import type * as Types from "../../modules/src/graphql/modules";

import type { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type PingQueryVariables = Types.Exact<{ [key: string]: never }>;

export type PingQuery = { ping?: string | null };

export const PingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Ping" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [{ kind: "Field", name: { kind: "Name", value: "ping" } }],
      },
    },
  ],
} as unknown as DocumentNode<PingQuery, PingQueryVariables>;
