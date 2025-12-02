export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <h1 className="text-xl font-bold">LiveCommerce</h1>
      <ul className="flex gap-4">
        <li className="hover:text-blue-600 cursor-pointer">Accueil</li>
        <li className="hover:text-blue-600 cursor-pointer">Produits</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
