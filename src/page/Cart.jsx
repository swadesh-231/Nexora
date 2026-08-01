import { Link, useNavigate } from "react-router";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, removeFromCart, changeQuantity, clearCart, totalPrice } =
    useCart();

  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="bg-white dark:bg-neutral-950">
        <div className="mx-auto max-w-2xl px-6 py-28 text-center">
          <ShoppingCart size={40} className="mx-auto text-gray-300 dark:text-gray-600" />

          <h1 className="mt-6 text-3xl font-medium tracking-tight text-black dark:text-white">
            Your cart is empty.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Browse the catalogue and add something you like.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 rounded-full bg-black dark:bg-white px-8 py-3.5 text-sm font-semibold text-white dark:text-black transition hover:bg-gray-800 dark:hover:bg-gray-200"
          >
            Browse Products
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-medium tracking-tight text-black dark:text-white">
            Your Cart
          </h1>

          <button
            onClick={clearCart}
            className="text-sm font-medium text-gray-500 dark:text-gray-400 transition hover:text-black dark:hover:text-white"
          >
            Clear cart
          </button>
        </div>

        {/* Items */}
        <ul className="mt-10 divide-y divide-gray-100 dark:divide-gray-800 border-y border-gray-100 dark:border-gray-800">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-5 py-5">
              <Link
                to={`/products/${item.id}`}
                className="h-20 w-20 shrink-0 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-neutral-900 p-2"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  to={`/products/${item.id}`}
                  className="text-sm font-semibold text-black dark:text-white hover:underline"
                >
                  {item.title}
                </Link>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  ${item.price.toFixed(2)} each
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-1 rounded-full border border-gray-200 dark:border-gray-800 p-1">
                <button
                  onClick={() => changeQuantity(item.id, -1)}
                  aria-label={`Decrease quantity of ${item.title}`}
                  className="rounded-full p-1.5 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-neutral-800 hover:text-black dark:hover:text-white"
                >
                  <Minus size={14} />
                </button>

                <span className="w-6 text-center text-sm font-medium">
                  {item.quantity}
                </span>

                <button
                  onClick={() => changeQuantity(item.id, 1)}
                  aria-label={`Increase quantity of ${item.title}`}
                  className="rounded-full p-1.5 text-gray-600 dark:text-gray-400 transition hover:bg-gray-100 dark:hover:bg-neutral-800 hover:text-black dark:hover:text-white"
                >
                  <Plus size={14} />
                </button>
              </div>

              <p className="w-20 shrink-0 text-right text-sm font-semibold text-black dark:text-white">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.title}`}
                className="rounded-lg p-2 text-gray-400 dark:text-gray-500 transition hover:bg-gray-100 dark:hover:bg-neutral-800 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>

        {/* Total */}
        <div className="mt-8 flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Total</span>

          <span className="text-3xl font-semibold tracking-tight text-black dark:text-white">
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <button className="mt-8 w-full rounded-full bg-black dark:bg-white px-8 py-4 text-sm font-semibold tracking-wide text-white dark:text-black transition hover:bg-gray-800 dark:hover:bg-gray-200">
          CHECKOUT
        </button>

        <Link
          to="/products"
          className="mt-4 block text-center text-sm font-medium text-gray-600 dark:text-gray-400 transition hover:text-black dark:hover:text-white"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
