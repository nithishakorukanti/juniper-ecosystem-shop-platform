const endpoint = import.meta.env.VITE_API_URL ?? "http://localhost:4100/graphql";
async function queryGraphQL(query, variables = {}) {
    const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
    });
    const body = await response.json();
    if (body.errors)
        throw new Error(body.errors[0].message);
    return body.data;
}
export async function fetchProducts() {
    const data = await queryGraphQL(`query { products { id name category priceGbp } }`);
    return data.products;
}
export async function fetchRecommendations(patientId) {
    const data = await queryGraphQL(`query($patientId: ID!) { recommendations(patientId: $patientId) { id reason score } }`, { patientId });
    return data.recommendations;
}
