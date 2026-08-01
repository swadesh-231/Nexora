import CounterCard from "../components/CounterCard";
import useCounter from "../hooks/useCounter";

const counters = [
  {
    id: "basic",
    title: "Basic",
    description: "No options at all — starts at 0 and steps by 1.",
    options: undefined,
  },
  {
    id: "bounded",
    title: "Bounded",
    description: "Starts at 5, clamped between 0 and 10. Buttons disable at the edges.",
    options: { initial: 5, min: 0, max: 10 },
  },
  {
    id: "stepped",
    title: "Stepped",
    description: "Steps by 25 and never drops below zero.",
    options: { step: 25, min: 0 },
  },
];

export default function Counter() {
  // A fourth, independent counter driven straight from the page.
  const total = useCounter({ initial: 0, min: 0 });

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            useCounter
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400">
            One custom hook, four counters. They share the logic but each keeps
            its own state.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {counters.map((counter) => (
            <CounterCard
              key={counter.id}
              title={counter.title}
              description={counter.description}
              options={counter.options}
            />
          ))}
        </div>

        {/* Inline usage */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 p-8 dark:border-white/10">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-black dark:text-white">
              Used directly in the page
            </h2>

            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Same hook, no CounterCard involved — proof it isn't tied to one
              component.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-semibold tabular-nums text-black dark:text-white">
              {total.count}
            </span>

            <button
              onClick={total.decrement}
              disabled={total.isMin}
              className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold transition hover:border-black disabled:cursor-not-allowed disabled:opacity-30 dark:border-white/20 dark:text-white dark:hover:border-white"
            >
              −1
            </button>

            <button
              onClick={total.increment}
              className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              +1
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
