import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is IELTS Prepa?",
    answer:
      "IELTS Prepa is an AI-powered platform that helps students prepare for the IELTS exam with realistic practice, simulator access, writing correction, and progress tracking.",
  },
  {
    question: "Can I practice all IELTS sections on the platform?",
    answer:
      "Yes. The goal of the platform is to help you prepare for Listening, Reading, Writing, and Speaking through a modern and structured learning experience.",
  },
  {
    question: "Does IELTS Prepa provide AI correction?",
    answer:
      "Yes. IELTS Prepa is designed to provide AI-based feedback for writing and speaking so students can understand their mistakes and improve faster.",
  },
  {
    question: "What is the difference between Bronze, Silver, and Gold?",
    answer:
      "The difference is mainly the duration of access and the number of simulator essays and corrections included in each plan.",
  },
  {
    question: "Can I use IELTS Prepa on mobile?",
    answer:
      "Yes. The platform is being designed to be responsive and usable on desktop, tablet, and mobile devices.",
  },
  {
    question: "Will there be subscriptions and online payment?",
    answer:
      "Yes. IELTS Prepa will include subscription plans and online payment integration so students can choose the plan that fits their preparation needs.",
  },
];

export default function FAQSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            FAQ
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            Frequently asked questions
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
            Everything students need to know before starting their IELTS preparation.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-slate-900 dark:text-white">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}