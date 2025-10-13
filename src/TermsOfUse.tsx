function TermsOfUse({ onBack }: { onBack: () => void }) {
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
          <h1 className="text-4xl font-bold text-black mb-4">AiNavi.co.uk Terms of Use</h1>
          <p className="text-gray-600 mb-8">Last Updated: June 10, 2025</p>

          <p className="text-gray-700 leading-relaxed mb-8">
            These Terms of Use ("Terms") govern your access to and use of the website ainavi.co.uk ("Website," "we," "us," or "our"). By accessing or using this Website, you ("User," "you," or "your") agree to be legally bound by these Terms. If you do not agree with any part of these Terms, you must not use this Website.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-2">
              By using this Website, you confirm that:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>You are at least 18 years old or have obtained parental/guardian consent.</li>
              <li>You will comply with all applicable UK laws and regulations.</li>
              <li>You will not use the Website for any unlawful, fraudulent, or harmful activities.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">2. Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these Terms at any time. Any changes will be posted on this page with an updated "Last Updated" date. Your continued use of the Website after changes constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">3. Access and Account Security</h2>
            <ul className="space-y-3 text-gray-700">
              <li>
                <strong>Account Registration:</strong> If the Website allows account creation, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your login credentials.
              </li>
              <li>
                <strong>Suspension/Termination:</strong> We may suspend or terminate access if you violate these Terms or engage in misuse.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">4. Intellectual Property Rights</h2>
            <ul className="space-y-3 text-gray-700 mb-4">
              <li>
                <strong>Ownership:</strong> All content (text, graphics, logos, software, trademarks) is owned by ainavi.co.uk or its licensors and protected under UK and international copyright laws.
              </li>
              <li>
                <strong>Permitted Use:</strong> You may view, download (for caching only), and print pages for personal, non-commercial use.
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-2">
              <strong>Restrictions:</strong> You must not:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Republish, sell, or redistribute content without permission.</li>
              <li>Use automated tools (e.g., scraping, data mining) without consent.</li>
              <li>Remove copyright notices.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">5. User-Generated Content</h2>
            <p className="text-gray-700 leading-relaxed mb-4 italic">where applicable</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>You retain ownership but grant us a non-exclusive, royalty-free license to use, modify, and display such content.</li>
              <li>You must not post illegal, defamatory, or infringing material.</li>
              <li>We reserve the right to remove any content without notice.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">6. Privacy & Data Protection</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Our Privacy Policy (linked) explains how we collect, use, and protect your data in compliance with UK GDPR and the Data Protection Act 2018.</li>
              <li>By using the Website, you consent to data processing as described in the Privacy Policy.</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-2">
              You have rights under UK data protection laws, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Accessing, correcting, or deleting your data.</li>
              <li>Objecting to processing.</li>
              <li>Lodging a complaint with the Information Commissioner's Office (ICO).</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">7. Disclaimers & Limitation of Liability</h2>
            <ul className="space-y-3 text-gray-700 mb-4">
              <li>
                <strong>No Warranty:</strong> The Website is provided "as is" without guarantees of accuracy, completeness, or uninterrupted service.
              </li>
              <li>
                <strong>Third-Party Content:</strong> We are not responsible for external links or third-party services.
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-2">
              <strong>Limitation of Liability:</strong> Under the Consumer Rights Act 2015, our liability is limited to foreseeable damages. We exclude liability for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Indirect, consequential, or punitive damages.</li>
              <li>Loss of data, profits, or business opportunities.</li>
              <li>Events beyond our control (e.g., cyberattacks, outages).</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">8. Prohibited Activities</h2>
            <p className="text-gray-700 leading-relaxed mb-2">You must not:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Use the Website for illegal purposes (e.g., fraud, harassment).</li>
              <li>Introduce malware, spam, or harmful code.</li>
              <li>Attempt unauthorized access to our systems.</li>
              <li>Violate any applicable UK laws.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">9. Termination</h2>
            <p className="text-gray-700 leading-relaxed">
              We may terminate or restrict your access at any time for violations of these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">10. Governing Law & Dispute Resolution</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>These Terms are governed by English and Welsh law.</li>
              <li>Any disputes will be resolved in the courts of England and Wales.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">11. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions about these Terms, please contact:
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

export default TermsOfUse;
