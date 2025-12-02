// Mise à jour de la structure pour Tailwind CSS et une meilleure typographie
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ product, onAdd }: { product: Product, onAdd: (product: Product) => void }) {
  return (
    <div className="border rounded-xl p-4 bg-white shadow hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
      <img 
        src={product.image} 
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg mb-4" 
      />

      <div className="text-lg font-semibold text-gray-800 truncate mb-1">{product.name}</div>
      <div className="text-xl font-bold text-red-600 mb-3">${product.price.toFixed(2)}</div>

      <button 
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" 
        onClick={() => onAdd(product)}
      >
        ➕ Ajouter au panier
      </button>
    </div>
  );
}