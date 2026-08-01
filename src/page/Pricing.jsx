import { useState } from "react";
import { useNavigate } from "react-router";
import { Check } from "lucide-react";
import { plans } from "../data/data";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const navigate = useNavigate();

  const handleChoose = (plan) => {
    // Free plan goes straight to the catalogue, paid plans go to sales.
    if (plan.monthly === 0) {
      navigate("/products");
      return;
    }

    navigate("/contact", {
      state: {
        plan: plan.name,
        billing: yearly ? "yearly" : "monthly",
      },
    });
  };

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            Simple, honest pricing.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Start free and upgrade when you are ready. No hidden fees, cancel
            whenever you like.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              !yearly
                ? "border-black dark:border-white bg-black dark:bg-white text-white dark:text-black"
                : "border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setYearly(true)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              yearly
                ? "border-black dark:border-white bg-black dark:bg-white text-white dark:text-black"
                : "border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
            }`}
          >
            Yearly
            <span className="ml-2 text-xs opacity-70">save 20%</span>
          </button>
        </div>

        {/* Plans */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col rounded-2xl border p-8 transition ${
                plan.featured
                  ? "border-black dark:border-white shadow-xl shadow-black/5"
                  : "border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white"
              }`}
            >
              {plan.featured && (
                <span className="mb-5 w-fit rounded-full bg-black dark:bg-white px-3 py-1 text-xs font-medium text-white dark:text-black">
                  Most popular
                </span>
              )}

              <h2 className="text-lg font-semibold tracking-tight text-black dark:text-white">
                {plan.name}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {plan.tagline}
              </p>

              {/* Price */}
              <div className="mt-8 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight text-black dark:text-white">
                  ${yearly ? plan.yearly : plan.monthly}
                </span>

                <span className="text-sm text-gray-500 dark:text-gray-400">/ month</span>
              </div>

              {yearly && plan.monthly > 0 && (
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  billed ${plan.yearly * 12} per year
                </p>
              )}

              <button
                onClick={() => handleChoose(plan)}
                className={`mt-8 rounded-full px-6 py-3 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
                    : "border border-gray-300 dark:border-gray-700 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-neutral-900"
                }`}
              >
                {plan.cta}
              </button>

              {/* Features */}
              <ul className="mt-8 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-6 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-black dark:text-white"
                      strokeWidth={2.5}
                    />
                    <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Footnote */}
        <p className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          Not sure which plan fits?{" "}
          <button
            onClick={() => navigate("/contact")}
            className="font-medium text-black dark:text-white underline underline-offset-4 hover:text-gray-600 dark:hover:text-gray-400"
          >
            Talk to us
          </button>
          .
        </p>
      </div>
    </section>
  );
}
