export const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    category: String!
    priceGbp: Float!
  }

  type Recommendation {
    id: ID!
    reason: String!
    score: Float!
  }

  type Query {
    products: [Product!]!
    recommendations(patientId: ID!): [Recommendation!]!
    health: String!
  }
`;
