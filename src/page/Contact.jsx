import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setForm({ name: "", email: "", message: "" });
    setSubmitted(true);
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-medium tracking-tight text-black sm:text-5xl">
            Let's Work Together.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-gray-600">
            Tell us about your project and we'll get back to you within 24
            hours.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-12 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-black"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-black"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-black"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows={6}
              required
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-black px-8 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-gray-800"
          >
            SEND MESSAGE
          </button>

          {submitted && (
            <p className="text-center text-sm text-green-600">
              Thanks! We'll be in touch soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
