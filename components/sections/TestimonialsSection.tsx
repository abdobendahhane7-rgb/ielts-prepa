const testimonials = [
  {
    name: "Sara M.",
    role: "IELTS Candidate",
    text: "The AI writing feedback helped me understand exactly why I was stuck at band 6.5. The platform feels clear and motivating.",
  },
  {
    name: "Youssef A.",
    role: "Master's Applicant",
    text: "The speaking simulator feels much closer to a real test than most websites. I really like the interface and score tracking.",
  },
  {
    name: "Nadia R.",
    role: "International Student",
    text: "I used IELTS Prepa every week and it made my preparation much more structured. The dashboard and feedback are very helpful.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            Testimonials
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            Students love preparing with IELTS Prepa
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
            A modern platform designed to make IELTS practice more structured,
            more realistic, and more effective.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-7 text-slate-600 dark:text-slate-400">
                “{item.text}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}