import { Minus, Plus, RotateCcw } from "lucide-react";
import useCounter from "../hooks/useCounter";

export default function CounterCard({ title, description, options }) {
  // Every CounterCard calls the hook itself, so each one gets its own state.
  const { count, increment, decrement, reset, isMin, isMax } =
    useCounter(options);

  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 p-8 dark:border-white/10">
      <h2 className="text-lg font-semibold tracking-tight text-black dark:text-white">
        {title}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {description}
      </p>

      {/* Value */}
      <p className="mt-8 text-center text-6xl font-semibold tracking-tight tabular-nums text-black dark:text-white">
        {count}
      </p>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={decrement}
          disabled={isMin}
          aria-label="Decrease"
          className="rounded-full border border-gray-300 p-3 text-black transition hover:border-black hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-gray-300 disabled:hover:bg-transparent dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white/5 dark:disabled:hover:border-white/20"
        >
          <Minus size={18} />
        </button>

        <button
          onClick={reset}
          aria-label="Reset"
          className="rounded-full border border-gray-300 p-3 text-gray-500 transition hover:border-black hover:text-black dark:border-white/20 dark:text-gray-400 dark:hover:border-white dark:hover:text-white"
        >
          <RotateCcw size={18} />
        </button>

        <button
          onClick={increment}
          disabled={isMax}
          aria-label="Increase"
          className="rounded-full bg-black p-3 text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 dark:disabled:hover:bg-white"
        >
          <Plus size={18} />
        </button>
      </div>
    </article>
  );
}
