import { useForm } from "react-hook-form";
import { useLocation } from "react-router";

const inputStyles =
  "w-full rounded-lg border px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 dark:bg-neutral-900 dark:text-white dark:placeholder:text-gray-500";

export default function Contact() {
  // Set by the Pricing page when it navigates here with a chosen plan.
  const { state } = useLocation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: state?.plan
        ? `Hi, I'd like to know more about the ${state.plan} plan (${state.billing} billing).`
        : "",
    },
  });

  // Only runs once every field passes validation.
  const onSubmit = async (data) => {
    console.log(data);

    // Stand-in for a real request, so isSubmitting is observable.
    await new Promise((resolve) => setTimeout(resolve, 600));

    // reset() clears isSubmitSuccessful too, which would hide the thank-you
    // message the moment it appeared.
    reset(
      { name: "", email: "", message: "" },
      { keepIsSubmitSuccessful: true },
    );
  };

  const borderStyles = (field) =>
    errors[field]
      ? "border-red-500 focus:border-red-500 dark:border-red-500"
      : "border-gray-300 focus:border-black dark:border-gray-700 dark:focus:border-white";

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-medium tracking-tight text-black dark:text-white sm:text-5xl">
            Let's Work Together.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Tell us about your project and we'll get back to you within 24
            hours.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-12 space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-black dark:text-white"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.name)}
              className={`${inputStyles} ${borderStyles("name")}`}
              {...register("name", {
                required: "Please tell us your name.",
                minLength: {
                  value: 2,
                  message: "That looks a little short.",
                },
              })}
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-black dark:text-white"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              aria-invalid={Boolean(errors.email)}
              className={`${inputStyles} ${borderStyles("email")}`}
              {...register("email", {
                required: "We need an email to reply to.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "That doesn't look like a valid email.",
                },
              })}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-black dark:text-white"
            >
              Message
            </label>

            <textarea
              id="message"
              rows={6}
              placeholder="Tell us about your project..."
              aria-invalid={Boolean(errors.message)}
              className={`${inputStyles} resize-none ${borderStyles("message")}`}
              {...register("message", {
                required: "Don't leave this one blank.",
                minLength: {
                  value: 20,
                  message: "A few more details would help — 20 characters min.",
                },
              })}
            />

            {errors.message && (
              <p className="mt-2 text-sm text-red-500">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-black px-8 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
          </button>

          {isSubmitSuccessful && (
            <p className="text-center text-sm text-green-600 dark:text-green-400">
              Thanks! We'll be in touch soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
