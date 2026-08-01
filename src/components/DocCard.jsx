import { ArrowUpRight, Clock } from "lucide-react";

const levelColors = {
  Beginner: "bg-green-500",
  Intermediate: "bg-amber-500",
  Advanced: "bg-red-500",
};

export default function DocCard({ title, description, category, level, readTime }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-950 p-6 transition hover:-translate-y-1 hover:border-black dark:hover:border-white hover:shadow-xl hover:shadow-black/5">
      {/* Top row */}
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-gray-100 dark:bg-neutral-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
          {category}
        </span>

        <ArrowUpRight
          size={18}
          className="text-gray-300 dark:text-gray-600 transition group-hover:text-black"
        />
      </div>

      {/* Title */}
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-black dark:text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-6 flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-4 text-xs text-gray-500 dark:text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${levelColors[level]}`} />
          {level}
        </span>

        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          {readTime}
        </span>
      </div>
    </article>
  );
}
