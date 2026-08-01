import { Plus, Star } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";

export default function ProductCard({
  id,
  title,
  category,
  price,
  discountPercentage,
  rating,
  stock,
  thumbnail,
}) {
  const { addToCart } = useCart();

  const oldPrice = price / (1 - discountPercentage / 100);

  const handleAdd = (e) => {
    // The whole card is a Link, so stop the click from navigating away.
    e.preventDefault();
    addToCart({ id, title, price, thumbnail });
  };

  return (
    <Link
      to={`/products/${id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-950 transition hover:-translate-y-0.5 hover:border-black dark:hover:border-white hover:shadow-lg hover:shadow-black/5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50 dark:bg-neutral-900">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-md bg-black dark:bg-white px-1.5 py-0.5 text-[11px] font-medium text-white dark:text-black">
          -{Math.round(discountPercentage)}%
        </span>

        {stock > 0 && (
          <button
            onClick={handleAdd}
            aria-label={`Add ${title} to cart`}
            className="absolute bottom-2 right-2 rounded-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-950 p-1.5 text-black dark:text-white shadow-sm transition hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black"
          >
            <Plus size={15} />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
          {category}
        </span>

        <h3 className="mt-1 line-clamp-1 text-sm font-semibold tracking-tight text-black dark:text-white">
          {title}
        </h3>

        {/* Price row */}
        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-semibold text-black dark:text-white">
                ${price.toFixed(2)}
              </span>

              <span className="text-xs text-gray-400 dark:text-gray-500 line-through">
                ${oldPrice.toFixed(2)}
              </span>
            </div>

            <p
              className={`mt-0.5 text-[11px] ${
                stock === 0
                  ? "text-red-500"
                  : stock < 10
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {stock === 0
                ? "Out of stock"
                : stock < 10
                  ? `Only ${stock} left`
                  : "In stock"}
            </p>
          </div>

          <span className="flex items-center gap-1 rounded-md bg-gray-100 dark:bg-neutral-800 px-1.5 py-1 text-[11px] font-medium text-gray-700 dark:text-gray-300">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            {rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
