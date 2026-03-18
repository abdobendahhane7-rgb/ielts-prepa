import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">

          {/* Left side */}
          <div className="hidden bg-gradient-to-br from-blue-600 to-indigo-600 p-10 text-white md:flex md:flex-col md:justify-between">

            <div>
              <Link href="/" className="text-2xl font-bold">
                IELTS <span className="text-blue-100">Prepa</span>
              </Link>

              <h2 className="mt-10 text-4xl font-bold leading-tight">
                Welcome back to your IELTS preparation
              </h2>

              <p className="mt-6 text-lg text-blue-100">
                Continue your training and track your IELTS progress with AI feedback.
              </p>
            </div>

            <p className="text-sm text-blue-100">
              AI-powered IELTS preparation platform
            </p>

          </div>

          {/* Right side */}
          <div className="p-8 sm:p-10 md:p-12">

            <div className="mx-auto max-w-md">

              <Link href="/" className="text-2xl font-bold md:hidden">
                IELTS <span className="text-blue-500">Prepa</span>
              </Link>

              <LoginForm />

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}