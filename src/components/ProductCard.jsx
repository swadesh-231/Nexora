import { Star } from "lucide-react";
import { Link } from "react-router";

export default function ProductCard({
  id,
  title,
  description,
  category,
  price,
  discountPercentage,
  rating,
  stock,
  thumbnail,
}) {
  const oldPrice = price / (1 - discountPercentage / 100);

  return (
    <Link
      to={`/products/${id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-black hover:shadow-xl hover:shadow-black/5"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-50">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
          -{Math.round(discountPercentage)}%
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
          {category}
        </span>

        <h3 className="mt-4 text-lg font-semibold tracking-tight text-black">
          {title}
        </h3>

        <p className="mt-2 flex-1 line-clamp-2 text-sm leading-relaxed text-gray-600">
          {description}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-baseline gap-2">
          <span className="text-xl font-semibold text-black">
            ${price.toFixed(2)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${oldPrice.toFixed(2)}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            {rating}
          </span>

          <span className={stock > 0 ? "text-gray-500" : "text-red-500"}>
            {stock > 0 ? `${stock} in stock` : "Out of stock"}
          </span>
        </div>
      </div>
    </Link>
  );
}
