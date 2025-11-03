import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-400 leading-relaxed">
              By accessing and using the Adryin's Snacks website and services,
              you accept and agree to be bound by the terms and provision of
              this agreement. If you do not agree to abide by the above, please
              do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              2. Use License
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the
              materials (information or software) on Adryin's Snacks website for
              personal, non-commercial transitory viewing only. This is the
              grant of a license, not a transfer of title, and under this
              license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-400 space-y-2">
              <li>Modifying or copying the materials</li>
              <li>
                Using the materials for any commercial purpose or for any public
                display
              </li>
              <li>
                Attempting to decompile or reverse engineer any software
                contained on the website
              </li>
              <li>
                Removing any copyright or other proprietary notations from the
                materials
              </li>
              <li>
                Transferring the materials to another person or "mirroring" the
                materials on any other server
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              3. Disclaimer
            </h2>
            <p className="text-gray-400 leading-relaxed">
              The materials on Adryin's Snacks website are provided on an 'as
              is' basis. Adryin's Snacks makes no warranties, expressed or
              implied, and hereby disclaims and negates all other warranties
              including, without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of
              rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              4. Limitations
            </h2>
            <p className="text-gray-400 leading-relaxed">
              In no event shall Adryin's Snacks or its suppliers be liable for
              any damages (including, without limitation, damages for loss of
              data or profit, or due to business interruption) arising out of
              the use or inability to use the materials on Adryin's Snacks
              website, even if Adryin's Snacks or an authorized representative
              has been notified orally or in writing of the possibility of such
              damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              5. Accuracy of Materials
            </h2>
            <p className="text-gray-400 leading-relaxed">
              The materials appearing on Adryin's Snacks website could include
              technical, typographical, or photographic errors. Adryin's Snacks
              does not warrant that any of the materials on its website are
              accurate, complete, or current. Adryin's Snacks may make changes
              to the materials contained on its website at any time without
              notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">6. Links</h2>
            <p className="text-gray-400 leading-relaxed">
              Adryin's Snacks has not reviewed all of the sites linked to its
              website and is not responsible for the contents of any such linked
              site. The inclusion of any link does not imply endorsement by
              Adryin's Snacks of the site. Use of any such linked website is at
              the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              7. Modifications
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Adryin's Snacks may revise these terms of service for its website
              at any time without notice. By using this website, you are
              agreeing to be bound by the then current version of these terms of
              service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              8. Governing Law
            </h2>
            <p className="text-gray-400 leading-relaxed">
              These terms and conditions are governed by and construed in
              accordance with the laws of the jurisdiction where Adryin's Snacks
              operates, and you irrevocably submit to the exclusive jurisdiction
              of the courts in that location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              9. Orders and Payment
            </h2>
            <div className="space-y-4">
              <p className="text-gray-400 leading-relaxed">
                All orders placed through our website are subject to acceptance
                and confirmation. We reserve the right to refuse or cancel any
                order at any time. Prices are subject to change without notice.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We accept payment through Stripe and cash payment in person at
                the school. By placing an order, you represent that you have the
                authority to make the purchase on behalf of yourself or the
                entity for which you are making the purchase.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              10. Contact Information
            </h2>
            <p className="text-gray-400 leading-relaxed">
              If you have any questions about these Terms of Service, please
              contact us at adryinssnacks@gmail.com.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
