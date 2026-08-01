import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Star } from "lucide-react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
        setMainImage(res.data.images[0]);
      } catch (err) {
        console.log(err);
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <section className="bg-white dark:bg-neutral-950">
        <p className="py-32 text-center text-sm text-gray-500 dark:text-gray-400">Loading...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white dark:bg-neutral-950">
        <div className="py-32 text-center">
          <p className="text-sm text-red-500">{error}</p>

          <Link
            to="/products"
            className="mt-6 inline-block rounded-full bg-black dark:bg-white px-6 py-2.5 text-sm font-semibold text-white dark:text-black transition hover:bg-gray-800 dark:hover:bg-gray-200"
          >
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const oldPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Back */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 transition hover:text-black dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Products
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="aspect-square rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-neutral-900">
              <img
                src={mainImage}
                alt={product.title}
                className="h-full w-full object-contain p-8"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {product.images.length > 1 &&
                product.images.map((image) => (
                  <button
                    key={image}
                    onClick={() => setMainImage(image)}
                    className={`h-20 w-20 rounded-xl border bg-gray-50 dark:bg-neutral-900 p-2 transition ${
                      mainImage === image
                        ? "border-black dark:border-white"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600"
                    }`}
                  >
                    <img
                      src={image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="rounded-full bg-gray-100 dark:bg-neutral-800 px-3 py-1 text-xs font-medium capitalize text-gray-700 dark:text-gray-300">
              {product.category}
            </span>

            <h1 className="mt-5 text-4xl font-medium tracking-tight text-black dark:text-white">
              {product.title}
            </h1>

            <div className="mt-4 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <Star size={15} className="fill-amber-400 text-amber-400" />
                {product.rating}
              </span>

              {product.brand && <span>{product.brand}</span>}

              <span className={product.stock > 0 ? "" : "text-red-500"}>
                {product.availabilityStatus}
              </span>
            </div>

            {/* Price */}
            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-black dark:text-white">
                ${product.price.toFixed(2)}
              </span>

              <span className="text-lg text-gray-400 dark:text-gray-500 line-through">
                ${oldPrice.toFixed(2)}
              </span>

              <span className="rounded-full bg-black dark:bg-white px-3 py-1 text-xs font-medium text-white dark:text-black">
                -{Math.round(product.discountPercentage)}%
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-gray-600 dark:text-gray-400">
              {product.description}
            </p>

            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className="mt-8 w-full rounded-full bg-black dark:bg-white px-8 py-4 text-sm font-semibold tracking-wide text-white dark:text-black transition hover:bg-gray-800 dark:hover:bg-gray-200 disabled:cursor-not-allowed disabled:bg-gray-300 dark:disabled:bg-neutral-700"
            >
              {product.stock === 0 ? "OUT OF STOCK" : "ADD TO CART"}
            </button>

            {/* Details */}
            <dl className="mt-10 divide-y divide-gray-100 dark:divide-gray-800 border-t border-gray-100 dark:border-gray-800 text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-gray-500 dark:text-gray-400">SKU</dt>
                <dd className="font-medium text-black dark:text-white">{product.sku}</dd>
              </div>

              <div className="flex justify-between py-3">
                <dt className="text-gray-500 dark:text-gray-400">Stock</dt>
                <dd className="font-medium text-black dark:text-white">{product.stock}</dd>
              </div>

              <div className="flex justify-between py-3">
                <dt className="text-gray-500 dark:text-gray-400">Warranty</dt>
                <dd className="font-medium text-black dark:text-white">
                  {product.warrantyInformation}
                </dd>
              </div>

              <div className="flex justify-between py-3">
                <dt className="text-gray-500 dark:text-gray-400">Shipping</dt>
                <dd className="font-medium text-black dark:text-white">
                  {product.shippingInformation}
                </dd>
              </div>

              <div className="flex justify-between py-3">
                <dt className="text-gray-500 dark:text-gray-400">Returns</dt>
                <dd className="font-medium text-black dark:text-white">
                  {product.returnPolicy}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-20">
          <h2 className="text-2xl font-medium tracking-tight text-black dark:text-white">
            Reviews ({product.reviews.length})
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.reviews.map((review) => (
              <article
                key={review.date + review.reviewerEmail}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6"
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300 dark:text-gray-600"
                      }
                    />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {review.comment}
                </p>

                <p className="mt-5 border-t border-gray-100 dark:border-gray-800 pt-4 text-xs font-medium text-black dark:text-white">
                  {review.reviewerName}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
