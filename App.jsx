import { useEffect, useState } from "react";
import productsData from "./products.json";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">🛍️ متجري للتسويق بالعمولة</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white shadow rounded-lg p-4 text-center">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded" />
            <h2 className="mt-2 text-lg font-semibold">{p.name}</h2>
            <p className="text-gray-600">${p.price}</p>
            <a
              href={p.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              اشترِ الآن
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
