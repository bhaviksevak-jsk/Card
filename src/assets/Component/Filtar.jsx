import { useEffect, useState } from "react";

function Filtar({ setCategory, setBrand, category, brand }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        console.log("Products API response:", data);
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div className="grid flex-1 grid-cols-1 gap-6 p-10 sm:grid-cols-2 lg:grid-cols-4 text-black">
      {products.map((product) => (
        <article
          key={product.id}
          className="rounded-2xl bg-white p-4 shadow-md shadow-black600/20"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="mb-3 h-80 w-full rounded-xl object-cover"
          />
          <h2 className="font-semibold">{product.title}</h2>
          <p className="mt-1 text-sm text-black">
            Category: {product.category}
          </p>
          <p className="mt-2 font-semibold">Price: ${product.price}</p>
        </article>
      ))}
    </div>
  );
}
export default Filtar;
