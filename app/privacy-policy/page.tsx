import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
              This Privacy Policy explains how IELTS Prepa collects, uses, and protects
              user information when using our platform.
            </p>
          </div>

          <div className="space-y-10 rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <section>
              <h2 className="text-2xl font-bold">1. Information We Collect</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                We may collect personal information such as your full name, email address,
                account credentials, subscription details, and activity on the platform.
                We may also collect technical information such as device details, browser
                information, and session activity for security and platform improvement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">2. How We Use Your Information</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                We use your information to provide access to IELTS Prepa, manage your
                account, process subscriptions, improve user experience, provide customer
                support, and protect the platform against misuse or unauthorized access.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">3. Subscription and Device Access</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                IELTS Prepa may apply access control rules related to subscriptions,
                including limits on the number of devices authorized to use a paid account.
                Device and session information may be used to enforce subscription rules
                and protect against account sharing.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">4. Data Security</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                We take reasonable technical and organizational measures to protect user
                data from unauthorized access, loss, misuse, or disclosure. However, no
                system can guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">5. Third-Party Services</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                IELTS Prepa may use trusted third-party services for payment processing,
                analytics, authentication, or communication. These providers may process
                certain user data only as needed to deliver their services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">6. User Rights</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Users may request access to their personal data, ask for corrections, or
                request account-related assistance through our support page. Additional
                rights may apply depending on local laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">7. Policy Updates</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                We may update this Privacy Policy from time to time to reflect changes in
                the platform, legal requirements, or service improvements. Continued use
                of IELTS Prepa after updates means acceptance of the revised policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">8. Contact</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                If you have questions about this Privacy Policy, you can contact us
                through the support page or by email at support@ieltsprepa.com.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}