const products = [
  { id: "p-101", name: "GLP-1 Nutrition Support Pack", category: "Nutrition", priceGbp: 49.0 },
  { id: "p-102", name: "Coach-led Movement Program", category: "Movement", priceGbp: 89.0 },
  { id: "p-103", name: "Pharmacist Check-in Bundle", category: "Clinical", priceGbp: 39.0 },
];

export const resolvers = {
  Query: {
    products: () => products,
    recommendations: (_: unknown, args: { patientId: string }) => [
      { id: "p-101", reason: `Matched from care plan signals for ${args.patientId}`, score: 0.93 },
      { id: "p-103", reason: "High confidence based on adherence and engagement patterns", score: 0.89 },
    ],
    health: () => "ok",
  },
};
