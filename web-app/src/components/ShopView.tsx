import { useEffect, useState } from "react";
import { fetchProducts, fetchRecommendations } from "../api/client";

export function ShopView() {
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts).catch(() => setProducts([]));
    fetchRecommendations("patient-uk-001").then(setRecommendations).catch(() => setRecommendations([]));
  }, []);

  return (
    <section style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}>
      <h2>Shop Discovery</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} - {p.category} - GBP {p.priceGbp}</li>
        ))}
      </ul>

      <h3>Recommended for this patient</h3>
      <ul>
        {recommendations.map((r) => (
          <li key={r.id}>{r.id} | score: {r.score} | {r.reason}</li>
        ))}
      </ul>
    </section>
  );
}
