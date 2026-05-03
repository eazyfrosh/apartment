/**
 * Terms of Service Page - Minimalist Luxury Design
 */

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-8">Terms of Service</h1>

          <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Agreement to Terms
              </h2>
              <p>
                These Terms of Service ("Terms") constitute a legally binding agreement made between you,
                whether personally or on behalf of an entity ("you") and Spicerhaart Real Estate Firm
                ("Company," "we," "us," or "our"), concerning your access to and use of the website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Intellectual Property Rights
              </h2>
              <p>
                Unless otherwise indicated, the site is our proprietary property and all source code,
                databases, functionality, software, website designs, audio, video, text, photographs,
                and graphics on the site are owned or controlled by us or licensed to us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                User Representations
              </h2>
              <p>By using the site, you represent and warrant that:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All registration information you submit is true, accurate, and current</li>
                <li>You have the legal capacity and you agree to comply with these Terms</li>
                <li>You are not a minor in the jurisdiction in which you reside</li>
                <li>You will not access the site through automated or non-human means</li>
                <li>You will not use the site for any illegal or unauthorized purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                User Restrictions
              </h2>
              <p>You may not access or use the site for any purpose other than that for which we make
              the site available. The site may not be used in connection with any commercial endeavors
              except those specifically endorsed or approved by us.</p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Disclaimer of Warranties
              </h2>
              <p>
                The site is provided on an "AS-IS" and "AS-AVAILABLE" basis. We make no warranties,
                expressed or implied, regarding the site. To the fullest extent permissible pursuant to
                applicable law, we disclaim all warranties, express or implied, including but not limited
                to implied warranties of merchantability and fitness for a particular purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Limitation of Liability
              </h2>
              <p>
                In no event shall the Company or its suppliers be liable for any damages (including,
                without limitation, damages for loss of data or profit, or due to business interruption)
                arising out of or in connection with the use or inability to use the materials on the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Indemnification
              </h2>
              <p>
                You agree to defend, indemnify, and hold harmless our company and its officers, directors,
                employees, and agents from and against any claims, damages, losses, liabilities, and
                expenses arising out of or in any way connected with your access to or use of the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Modifications and Interruptions
              </h2>
              <p>
                We reserve the right to modify or discontinue, temporarily or permanently, the site (or
                any part thereof) with or without notice. You agree that we will not be liable to you for
                any modification, suspension, or discontinuance of the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Governing Law
              </h2>
              <p>
                These Terms and your use of the site are governed by and construed in accordance with the
                laws of England and Wales, and you irrevocably submit to the exclusive jurisdiction of the
                courts in that location.
              </p>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at:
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
