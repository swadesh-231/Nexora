import { useState } from "react";
import { docs } from "../data/data";
import DocCard from "../components/DocCard";

const categories = ["All", ...new Set(docs.map((doc) => doc.category))];

export default function Docs() {
  const [active, setActive] = useState("All");

  const filteredDocs =
    active === "All" ? docs : docs.filter((doc) => doc.category === active);

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            Documentation
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-balance text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Everything you need to build, style, and ship — {docs.length} guides
            from first install to production deploy.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                active === category
                  ? "border-black dark:border-white bg-black dark:bg-white text-white dark:text-black"
                  : "border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => (
            <DocCard
              key={doc.id}
              title={doc.title}
              description={doc.description}
              category={doc.category}
              level={doc.level}
              readTime={doc.readTime}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
