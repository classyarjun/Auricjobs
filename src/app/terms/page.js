import Link from 'next/link';
import Navbar from '../../components/Navbar';

export const metadata = { title: 'Terms and conditions' };

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <article className="rounded-2xl border border-[#e1e8e2] bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-semibold text-[#18362c]">Terms and conditions</h1>
          <p className="mt-2 text-sm text-[#718078]">Auric City Jobs · Last updated December 13, 2026</p>
          <div className="mt-8 space-y-7 text-sm leading-7 text-[#58675f]">
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Using the service</h2>
              <p className="mt-2">Auric City Jobs provides job listings and an online application service. Listings are managed by authorized administrators. A listing or completed application is not a job offer, promise of employment, or guarantee that an employer will contact or select you. Review each role and its requirements before applying.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Applications and identity document</h2>
              <p className="mt-2">You must provide accurate contact, identity, bank, and application details. Candidate login matches the Aadhaar number and mobile number from a payment-verified application; it does not verify identity with UIDAI. Do not provide Aadhaar, PAN, UAN, or bank details unless you are authorized to do so and have read the <Link href="/privacy-policy" className="font-semibold text-[#315d43] underline">Privacy Policy</Link>. Sensitive application fields are encrypted before storage. Images from earlier applications remain private and are scheduled for deletion within 30 days of upload.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Application fee and payment</h2>
              <p className="mt-2">The application fee shown before checkout applies to each application and is processed by Cashfree. An application is submitted only after the backend verifies the payment with Cashfree. A fee does not buy or guarantee employment. See the <Link href="/refund-policy" className="font-semibold text-[#315d43] underline">Refund Policy</Link>.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Acceptable use</h2>
              <p className="mt-2">Do not submit false, unauthorized, or unlawful information; interfere with the service; or attempt to access another applicant’s information. We may suspend access to protect applicants, listings, and the service.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Availability and liability</h2>
              <p className="mt-2">The service and listings may change or become unavailable. To the extent allowed by applicable law, the service is provided as available, without a guarantee of uninterrupted access or a particular employment outcome. Nothing in these terms limits rights that cannot be limited by law.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Governing law</h2>
              <p className="mt-2">These terms are governed by the laws applicable in India, subject to mandatory consumer protections and jurisdiction requirements.</p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
