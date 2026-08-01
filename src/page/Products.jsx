import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=30");
        setProducts(res.data.products);
      } catch (err) {
        console.log(err);
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            Products
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Browse our catalogue — {products.length} products, fresh from the
            store and ready to ship.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="mt-16 text-center text-sm text-gray-500 dark:text-gray-400">
            Loading products...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="mt-16 text-center text-sm text-red-500">{error}</p>
        )}

        {!loading && !error && (
          <>
            {/* Filters */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActive(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition ${
                    active === category
                      ? "border-black dark:border-white bg-black dark:bg-white text-white dark:text-black"
                      : "border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  category={product.category}
                  price={product.price}
                  discountPercentage={product.discountPercentage}
                  rating={product.rating}
                  stock={product.stock}
                  thumbnail={product.thumbnail}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
