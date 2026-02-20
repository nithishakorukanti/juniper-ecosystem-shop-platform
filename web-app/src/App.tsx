import { ShopView } from "./components/ShopView";

export function App() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", maxWidth: 960, margin: "0 auto", padding: 20 }}>
      <h1>Juniper Ecosystem Shop Platform</h1>
      <p>POC for fullstack shop + recommendations experiences across Juniper ecosystem surfaces.</p>
      <ShopView />
    </main>
  );
}
