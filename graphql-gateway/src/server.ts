import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { resolvers } from "./resolvers/index.js";
import { typeDefs } from "./schema/typeDefs.js";

const port = Number(process.env.PORT ?? 4100);

const server = new ApolloServer({ typeDefs, resolvers });

startStandaloneServer(server, { listen: { port } }).then(({ url }) => {
  console.log(`GraphQL Gateway running at ${url}`);
});
