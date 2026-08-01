import { Link } from "react-router";
import { ArrowRight, Star } from "lucide-react";

const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "40+", label: "Global Clients" },
  { value: "8 yrs", label: "Of Experience" },
  { value: "99%", label: "Client Retention" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-white dark:bg-neutral-950">
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)] dark:bg-[linear-gradient(to_right,#1c1c1c_1px,transparent_1px),linear-gradient(to_bottom,#1c1c1c_1px,transparent_1px)]" />

      <div className="relative mx-auto w-full max-w-4xl px-6 py-20 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
          <span className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className="fill-black text-black dark:fill-white dark:text-white"
              />
            ))}
          </span>
          Trusted by 40+ teams worldwide
        </div>

        {/* Headline */}
        <h1 className="mt-8 text-balance text-4xl font-medium leading-[1.05] tracking-tight text-black dark:text-white sm:text-6xl md:text-7xl">
          We Build Digital Products That Drive Growth.
        </h1>

        {/* Subtext */}
        <p className="mx-auto mt-7 max-w-xl text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
          From startups to global brands — we design, develop, and deliver
          high-performing web and mobile solutions that turn ideas into impact.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="group flex w-full items-center justify-center gap-2 rounded-full bg-black dark:bg-white px-8 py-4 text-sm font-semibold tracking-wide text-white dark:text-black shadow-lg shadow-black/10 transition hover:bg-gray-800 dark:hover:bg-gray-200 sm:w-auto">
            EXPLORE PROJECTS
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

          <Link
            to="/contact"
            className="flex w-full items-center justify-center rounded-full border border-gray-300 px-8 py-4 text-sm font-semibold tracking-wide text-black transition hover:border-black hover:bg-gray-50 dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white/5 sm:w-auto"
          >
            CONTACT US
          </Link>
        </div>

        {/* Stats */}
        <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-y-8 border-t border-gray-200 dark:border-gray-800 pt-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-2xl font-semibold tracking-tight text-black dark:text-white sm:text-3xl">
                {stat.value}
              </dt>

              <dd className="mt-1 text-xs tracking-wide text-gray-500 dark:text-gray-400 sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
