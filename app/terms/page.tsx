import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
              Legal
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
              These Terms of Service govern your use of IELTS Prepa and the services
              available through our platform.
            </p>
          </div>

          <div className="space-y-10 rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <section>
              <h2 className="text-2xl font-bold">1. Acceptance of Terms</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                By accessing or using IELTS Prepa, you agree to be bound by these
                Terms of Service. If you do not agree with these terms, you should
                not use the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">2. Use of the Platform</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                IELTS Prepa provides tools and resources for IELTS preparation,
                including training content, simulator access, and educational support
                features. You agree to use the platform only for lawful purposes and
                in accordance with these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">3. Accounts and Access</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                You are responsible for maintaining the confidentiality of your account
                credentials and for all activity that occurs under your account. You
                must provide accurate information when creating and using your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">4. Subscription Services</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Some features of IELTS Prepa may require an active subscription.
                Subscription access, benefits, renewal rules, and premium features
                may vary depending on the selected plan.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">5. Device Access Restrictions</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Paid subscriptions may be restricted to a limited number of devices.
                IELTS Prepa reserves the right to apply technical measures to prevent
                unauthorized account sharing and protect subscription integrity.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">6. Payments and Billing</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                If you purchase a subscription, you agree to provide valid payment
                information and authorize charges associated with the selected plan.
                Billing terms may be subject to additional payment provider policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">7. Prohibited Conduct</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                You agree not to misuse the platform, attempt unauthorized access,
                share restricted subscription access in violation of platform rules,
                or engage in activity that could damage the service or its users.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">8. Service Changes</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                IELTS Prepa may update, modify, suspend, or improve features, pricing,
                and platform functionality at any time in order to maintain and improve
                the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">9. Limitation of Liability</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                IELTS Prepa is provided on an as-available basis. While we aim to
                deliver a reliable and useful service, we do not guarantee uninterrupted
                operation or specific outcomes from using the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">10. Contact</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                If you have any questions about these Terms of Service, you can contact
                us through the support page or by email at support@ieltsprepa.com.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}