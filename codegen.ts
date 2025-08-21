import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: 'http://localhost:4000/', // Or path to your schema file
  documents: 'src/**/*.graphql', // Path to your GraphQL query/mutation files
  generates: {
    './src/graphql/generated/': {
      preset: 'client',
      config: {
        withCompositionFunctions: true,
        dedupeFragments: true,
        useTypeImports: true,
        addDocBlocks: true,
        skipTypename: true,
      },
      plugins: [{ add: { content: '// @ts-nocheck' } }],
    },
    './src/graphql/generated': {
      preset: 'near-operation-file',
      presetConfig: {
        extension: '.gql.ts',
        baseTypesPath: './graphql.ts',
      },
      config: {
        useTypeImports: true,
        skipTypename: true,
      },
      plugins: ['typescript-operations', 'typed-document-node'],
    },
  },

  hooks: {
    afterAllFileWrite: ['prettier --write'],
  },
};

export default config;