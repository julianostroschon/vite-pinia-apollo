/* eslint-disable */
// @ts-nocheck
import type { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
};

export type Login = {
  token: Scalars["String"]["output"];
  user: User;
};

export type LoginCredentials = {
  password: Scalars["String"]["input"];
  username: Scalars["String"]["input"];
};

export type Mutation = {
  _empty: Scalars["String"]["output"];
  login: Login;
};

export type MutationLoginArgs = {
  credentials: LoginCredentials;
};

export type Query = {
  _empty: Scalars["String"]["output"];
  me?: Maybe<User>;
  ping?: Maybe<Scalars["String"]["output"]>;
  userGet?: Maybe<User>;
  usersLoad: Array<User>;
};

export type QueryUserGetArgs = {
  id: Scalars["ID"]["input"];
};

export type User = {
  createdAt?: Maybe<Scalars["String"]["output"]>;
  email: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  role: UserRole;
  updatedAt?: Maybe<Scalars["String"]["output"]>;
  username: Scalars["String"]["output"];
};

export enum UserRole {
  Admin = "ADMIN",
  User = "USER",
}

export type PingQueryVariables = Exact<{ [key: string]: never }>;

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
