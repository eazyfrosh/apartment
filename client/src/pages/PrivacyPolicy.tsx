/**
 * Privacy Policy Page - Minimalist Luxury Design
 */

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-8">Privacy Policy</h1>

          <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Introduction
              </h2>
              <p>
                Spicerhaart Real Estate Firm ("we," "us," "our," or "Company") is committed to protecting
                your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
                your information when you visit our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Information We Collect
              </h2>
              <p>
                We may collect information about you in a variety of ways. The information we may collect
                on the site includes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Personal Data: Name, email address, phone number, and property preferences</li>
                <li>Device Data: Browser type, IP address, and operating system</li>
                <li>Usage Data: Pages visited, time spent on pages, and links clicked</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Use of Your Information
              </h2>
              <p>Having accurate information about you permits us to provide you with a smooth, efficient,
              and customized experience. Specifically, we may use information collected about you via the
              site to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Generate a personal profile about you so that future visits to the site will be
                personalized</li>
                <li>Increase the efficiency and operation of the site</li>
                <li>Monitor and analyze usage and trends to improve your experience with the site</li>
                <li>Notify you about changes to our site</li>
                <li>Respond to your inquiries and fulfill your requests</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Disclosure of Your Information
              </h2>
              <p>
                We may share your information in the following situations:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>By Law or to Protect Rights: If we believe the release of information is necessary to
                comply with the law</li>
                <li>Third-Party Service Providers: We may share your information with third parties that
                perform services for us</li>
                <li>Business Transfers: Your information may be transferred as part of our business assets</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Security of Your Information
              </h2>
              <p>
                We use administrative, technical, and physical security measures to protect your personal
                information. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Contact Us
              </h2>
              <p>
                If you have questions or comments about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 space-y-2">
                <p>Spicerhaart Real Estate Firm</p>
                <p>Colwyn House, Sheepen Place</p>
                <p>Colchester, Essex CO3 3LD, England, UK</p>
                <p>Email: perrybenjamin433@gmail.com</p>
              </div>
            </section>

            <section className="pt-8 border-t border-border">
              <p className="text-sm opacity-60">
                Last Updated: {new Date().toLocaleDateString('en-GB')}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
