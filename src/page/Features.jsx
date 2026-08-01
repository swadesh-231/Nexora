import {
  Gauge,
  Layers,
  LineChart,
  Puzzle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { features } from "../data/data";
import CounterCard from "../components/CounterCard";
import NewsletterForm from "../components/NewsletterForm";

const icons = { Zap, Layers, ShieldCheck, Gauge, Puzzle, LineChart };

export default function Features() {
  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            Everything you need to ship.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400">
            The boring parts are already handled, so you can spend your time on
            the product itself.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = icons[feature.icon];

            return (
              <article
                key={feature.id}
                className="rounded-2xl border border-gray-200 p-6 transition hover:border-black dark:border-white/10 dark:hover:border-white/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-black dark:bg-white/10 dark:text-white">
                  <Icon size={19} />
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-black dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Counter (custom hook) + newsletter (react-hook-form) */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <CounterCard
            title="Counter"
            description="A basic counter built with the useCounter custom hook."
            options={{ initial: 0, min: 0 }}
          />

          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
