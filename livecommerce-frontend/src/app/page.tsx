import ProductCard from "@/app/components/ProductCard";
import VideoPlayer from "./components/VideoPlayer";

const products = [
  { name: "Produit 1", price: 19.99, image: "https://picsum.photos/200" },
  { name: "Produit 2", price: 29.99, image: "https://picsum.photos/201" },
  { name: "Produit 3", price: 39.99, image: "https://picsum.photos/202" },
];

export default function Home() {
  return (
    <div>
      <h1 className="title">🔥 LiveCommerce</h1>

      <div className="video-box">🎥 Live en cours…</div>

      <h2 className="title" style={{ fontSize: "26px" }}>🛍️ Produits disponibles</h2>

      <div className="products-grid">
        {products.map((p, i) => (
          <ProductCard key={i} product={p} onAdd={() => {}} />
        ))}
      </div>
    </div>
  );
}
