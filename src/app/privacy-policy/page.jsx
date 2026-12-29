import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Code & Design",
  description:
    "Learn how Code & Design collects, uses, and protects information submitted through this portfolio website.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-200 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-8xl">
        <div className="mb-10 border-b border-slate-800 pb-6">
          <p className="text-sm font-medium uppercase tracking-widest text-cyan-400">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Last updated: December 29, 2026
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-slate-300 md:text-base">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact inquiry or message through this
              portfolio website, we may collect your name, email address,
              subject, and message content so we can respond to your request.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-slate-300">
              <li>To reply to client inquiries and project discussions.</li>
              <li>To improve website performance, security, and content.</li>
              <li>To prevent spam, abuse, or unauthorized access.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">
              3. Cookies &amp; Authentication
            </h2>
            <p>
              Essential HTTP-only cookies are used strictly for secure admin
              authentication. We do not sell or trade your personal information
              to third parties.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">
              4. Data Security
            </h2>
            <p>
              Reasonable technical measures are used to protect submitted data.
              However, no method of transmission over the internet is 100%
              secure.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">
              5. Contact
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please reach
              out through the{" "}
              <Link
                href="/contact"
                className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-cyan-400 hover:text-cyan-300"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}