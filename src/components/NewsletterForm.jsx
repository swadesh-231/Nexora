import { useForm } from "react-hook-form";

const fieldStyles =
  "w-full rounded-lg border px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 dark:bg-neutral-900 dark:text-white dark:placeholder:text-gray-500";

export default function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    defaultValues: { email: "", teamSize: "" },
  });

  const onSubmit = async (data) => {
    console.log(data);

    // Stand-in for a real request so isSubmitting is visible.
    await new Promise((resolve) => setTimeout(resolve, 600));

    reset({ email: "", teamSize: "" }, { keepIsSubmitSuccessful: true });
  };

  const borderStyles = (field) =>
    errors[field]
      ? "border-red-500 focus:border-red-500 dark:border-red-500"
      : "border-gray-300 focus:border-black dark:border-gray-700 dark:focus:border-white";

  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 p-8 dark:border-white/10">
      <h3 className="text-lg font-semibold tracking-tight text-black dark:text-white">
        Get the early access list
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        We're rolling out new features weekly. Leave your email and we'll keep
        you posted.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-8 space-y-4"
      >
        <div>
          <label
            htmlFor="newsletter-email"
            className="mb-2 block text-sm font-medium text-black dark:text-white"
          >
            Work email
          </label>

          <input
            id="newsletter-email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={`${fieldStyles} ${borderStyles("email")}`}
            {...register("email", {
              required: "An email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "That doesn't look like a valid email.",
              },
            })}
          />

          {errors.email && (
            <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="newsletter-team"
            className="mb-2 block text-sm font-medium text-black dark:text-white"
          >
            Team size
          </label>

          <select
            id="newsletter-team"
            aria-invalid={Boolean(errors.teamSize)}
            className={`${fieldStyles} ${borderStyles("teamSize")}`}
            {...register("teamSize", { required: "Pick a team size." })}
          >
            <option value="">Select one...</option>
            <option value="solo">Just me</option>
            <option value="small">2 – 10 people</option>
            <option value="medium">11 – 50 people</option>
            <option value="large">50+ people</option>
          </select>

          {errors.teamSize && (
            <p className="mt-2 text-sm text-red-500">
              {errors.teamSize.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        >
          {isSubmitting ? "JOINING..." : "JOIN THE LIST"}
        </button>

        {isSubmitSuccessful && (
          <p className="text-center text-sm text-green-600 dark:text-green-400">
            You're on the list — talk soon.
          </p>
        )}
      </form>
    </article>
  );
}
