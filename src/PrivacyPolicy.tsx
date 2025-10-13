function PrivacyPolicy({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <button
          onClick={onBack}
          className="mb-8 text-[#8E3BFF] hover:text-[#7F95D1] font-semibold flex items-center gap-2 transition-colors"
        >
          ← Back to Home
        </button>

        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-black mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last Updated: June 10, 2025</p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              This Privacy Policy governs the collection, processing, and protection of personal data by ainavi.co.uk ("we", "us", or "our"). As ainavi.co.uk is a website, it is operated by the individual or entity responsible for the website. For the purpose of this policy, we will assume it is operated by [Your Legal Entity Name], registered in [United Kingdom] with company number [Your Company Number, if applicable, otherwise remove] and registered office at [Your Registered Business Address, if applicable, otherwise remove or adapt to a suitable contact address].
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We are committed to protecting your privacy and ensuring the security of your personal information in accordance with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>The UK General Data Protection Regulation (UK GDPR)</li>
              <li>The Data Protection Act 2018</li>
              <li>The Privacy and Electronic Communications Regulations (PECR)</li>
              <li>Other applicable UK and EU laws</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              By using our website, you consent to the data practices described in this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">2. Detailed Definitions</h2>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Personal Data:</strong> Any information relating to an identifiable individual (e.g., name, ID number, location data).</li>
              <li><strong>Processing:</strong> Any operation performed on personal data (collection, recording, organisation, etc.).</li>
              <li><strong>Data Controller:</strong> The entity determining purposes and means of processing (us).</li>
              <li><strong>Data Processor:</strong> A third party processing data on our behalf.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">3. Comprehensive Data Collection</h2>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">3.1 Data You Provide Directly</h3>
            <p className="text-gray-700 leading-relaxed mb-2">We collect information when you:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Register an account (username, password, contact details)</li>
              <li>Complete forms (contact requests, surveys, applications)</li>
              <li>Make purchases (billing address, payment details via secure gateways)</li>
              <li>Subscribe to newsletters (email preferences)</li>
              <li>Participate in interactive features (comments, reviews)</li>
            </ul>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">3.2 Data Collected Automatically</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li><strong>Technical Data:</strong> IP address, browser type/version, device characteristics</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent, navigation paths, clickstream data</li>
              <li><strong>Location Data:</strong> Approximate geographic location derived from IP address</li>
            </ul>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">3.3 Data From Third Parties</h3>
            <p className="text-gray-700 leading-relaxed mb-2">We may receive data from:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Analytics providers (Google Analytics)</li>
              <li>Advertising networks (Google Ads, Meta Pixel)</li>
              <li>Payment processors (Stripe, PayPal)</li>
              <li>Social media platforms (Facebook, Twitter integrations)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">4. Lawful Bases & Processing Purposes</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We process data under these UK GDPR Article 6 lawful bases:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border border-gray-300">
                <thead className="bg-stone-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Purpose</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Lawful Basis</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Examples</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Service delivery</td>
                    <td className="border border-gray-300 px-4 py-2">Contractual necessity</td>
                    <td className="border border-gray-300 px-4 py-2">Account creation, order processing</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Customer support</td>
                    <td className="border border-gray-300 px-4 py-2">Legitimate interest</td>
                    <td className="border border-gray-300 px-4 py-2">Responding to inquiries</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Marketing communications</td>
                    <td className="border border-gray-300 px-4 py-2">Consent</td>
                    <td className="border border-gray-300 px-4 py-2">Email newsletters (opt-in required)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Website analytics</td>
                    <td className="border border-gray-300 px-4 py-2">Legitimate interest</td>
                    <td className="border border-gray-300 px-4 py-2">Improving user experience</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Legal compliance</td>
                    <td className="border border-gray-300 px-4 py-2">Legal obligation</td>
                    <td className="border border-gray-300 px-4 py-2">Fraud prevention, tax reporting</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">5. Data Sharing & International Transfers</h2>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">5.1 Categories of Recipients</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li><strong>IT Service Providers:</strong> Hosting companies, cloud storage providers</li>
              <li><strong>Marketing Platforms:</strong> Email service providers (Mailchimp)</li>
              <li><strong>Payment Processors:</strong> Stripe, PayPal (we do not store card details)</li>
              <li><strong>Professional Advisors:</strong> Accountants, lawyers (when necessary)</li>
            </ul>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">5.2 International Transfers</h3>
            <p className="text-gray-700 leading-relaxed mb-2">
              Where data is transferred outside the UK, we implement safeguards:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>UK Adequacy Regulations (for EU/EEA transfers)</li>
              <li>Standard Contractual Clauses (SCCs)</li>
              <li>Binding Corporate Rules (BCRs) where applicable</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">6. Cookie Policy (PECR Compliance)</h2>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">6.1 Cookie Categories</h3>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border border-gray-300">
                <thead className="bg-stone-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Type</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Purpose</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Examples</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Consent Required</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Essential</td>
                    <td className="border border-gray-300 px-4 py-2">Website functionality</td>
                    <td className="border border-gray-300 px-4 py-2">Session cookies, login security</td>
                    <td className="border border-gray-300 px-4 py-2">No</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Performance</td>
                    <td className="border border-gray-300 px-4 py-2">Analytics & improvements</td>
                    <td className="border border-gray-300 px-4 py-2">Google Analytics (anonymized)</td>
                    <td className="border border-gray-300 px-4 py-2">Yes</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Functional</td>
                    <td className="border border-gray-300 px-4 py-2">Enhanced features</td>
                    <td className="border border-gray-300 px-4 py-2">Language preferences</td>
                    <td className="border border-gray-300 px-4 py-2">Yes</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Targeting</td>
                    <td className="border border-gray-300 px-4 py-2">Advertising & personalization</td>
                    <td className="border border-gray-300 px-4 py-2">Facebook Pixel</td>
                    <td className="border border-gray-300 px-4 py-2">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">6.2 Consent Management</h3>
            <p className="text-gray-700 leading-relaxed mb-2">We use a cookie banner with:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Clear opt-in for non-essential cookies</li>
              <li>Granular preference controls</li>
              <li>Easy withdrawal options</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">7. Data Retention Schedule</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We retain data only as long as necessary:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border border-gray-300">
                <thead className="bg-stone-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Data Type</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Retention Period</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Account data</td>
                    <td className="border border-gray-300 px-4 py-2">3 years after last activity</td>
                    <td className="border border-gray-300 px-4 py-2">Customer relationship management</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Financial records</td>
                    <td className="border border-gray-300 px-4 py-2">7 years</td>
                    <td className="border border-gray-300 px-4 py-2">Legal obligation (HMRC)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Marketing consents</td>
                    <td className="border border-gray-300 px-4 py-2">2 years after last interaction</td>
                    <td className="border border-gray-300 px-4 py-2">Consent renewal</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Website analytics</td>
                    <td className="border border-gray-300 px-4 py-2">26 months (anonymized thereafter)</td>
                    <td className="border border-gray-300 px-4 py-2">Business intelligence</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">8. Your Rights (UK GDPR Chapter 3)</h2>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">8.1 Comprehensive Rights Overview</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li><strong>Right to Access</strong> – Obtain a copy of your data (Subject Access Request)</li>
              <li><strong>Right to Rectification</strong> – Correct inaccurate/incomplete data</li>
              <li><strong>Right to Erasure</strong> – Request deletion ("right to be forgotten")</li>
              <li><strong>Right to Restriction</strong> – Limit processing in certain circumstances</li>
              <li><strong>Right to Data Portability</strong> – Receive your data in a structured format</li>
              <li><strong>Right to Object</strong> – Stop processing for direct marketing/legitimate interests</li>
              <li><strong>Right to Withdraw Consent</strong> – For consent-based processing</li>
              <li><strong>Right to Complain</strong> – Lodge a complaint with the ICO</li>
            </ul>

            <h3 className="text-xl font-bold text-black mb-3 mt-6">8.2 How to Exercise Rights</h3>
            <p className="text-gray-700 leading-relaxed mb-2">
              Submit requests to admin@ainavi.co.uk with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Proof of identity (to prevent unauthorized access)</li>
              <li>Specific details about your request</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              We respond within 30 calendar days (may extend by 2 months for complex requests).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">9. Security Measures</h2>
            <p className="text-gray-700 leading-relaxed mb-2">
              We implement state-of-the-art protections:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li><strong>Technical:</strong> Encryption (TLS 1.3), firewalls, regular security audits</li>
              <li><strong>Organizational:</strong> Staff training, access controls, data minimization</li>
              <li><strong>Procedural:</strong> Incident response plan, regular backups</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">10. Children's Data Protection</h2>
            <p className="text-gray-700 leading-relaxed">
              We do not knowingly collect data from children under 13 without parental consent. Parents may contact us to review or delete such data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">11. Policy Updates & Notification</h2>
            <p className="text-gray-700 leading-relaxed mb-2">We will:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Post policy changes on this page with a new "Last Updated" date</li>
              <li>Notify users of material changes via email (where appropriate)</li>
              <li>Archive previous versions for transparency</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">12. Contact & Complaints</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions or to exercise rights:
            </p>
            <p className="text-gray-700 leading-relaxed">
              Email: <a href="mailto:admin@ainavi.co.uk" className="text-[#8E3BFF] hover:underline">admin@ainavi.co.uk</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
