import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { fetchProducts, fetchRecommendations } from "../api/client";
export function ShopView() {
    const [products, setProducts] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    useEffect(() => {
        fetchProducts().then(setProducts).catch(() => setProducts([]));
        fetchRecommendations("patient-uk-001").then(setRecommendations).catch(() => setRecommendations([]));
    }, []);
    return (_jsxs("section", { style: { border: "1px solid #ddd", borderRadius: 8, padding: 16 }, children: [_jsx("h2", { children: "Shop Discovery" }), _jsx("ul", { children: products.map((p) => (_jsxs("li", { children: [p.name, " - ", p.category, " - GBP ", p.priceGbp] }, p.id))) }), _jsx("h3", { children: "Recommended for this patient" }), _jsx("ul", { children: recommendations.map((r) => (_jsxs("li", { children: [r.id, " | score: ", r.score, " | ", r.reason] }, r.id))) })] }));
}
