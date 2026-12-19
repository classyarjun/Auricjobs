import Navbar from '../../components/Navbar';

export const metadata = { title: 'Privacy policy' };

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <article className="rounded-2xl border border-[#e1e8e2] bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-semibold text-[#18362c]">Privacy policy</h1>
          <p className="mt-2 text-sm text-[#718078]">Auric City Jobs · Last updated December 13, 2026</p>

          <div className="mt-8 space-y-7 text-sm leading-7 text-[#58675f]">
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Information collected</h2>
              <p className="mt-2">When you apply, we collect your name as on Aadhaar, mobile number, email, date of birth, Aadhaar number, PAN, optional UAN, address, bank name and account details, qualification, selected job, and application/payment status. Aadhaar, PAN/UAN, date of birth, address, and bank details are encrypted before storage. Cashfree processes the application-fee payment; the bank details collected on the application form are separate and are not used to process that fee.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">How information is used</h2>
              <p className="mt-2">Application details are used to receive and process your job application, contact you about it, support recruitment and application administration, verify the application fee, prevent duplicate or fraudulent transactions, provide a payment receipt, and match Aadhaar and mobile details for login after payment verification. Matching details does not verify identity with UIDAI.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Previously uploaded Aadhaar images</h2>
              <p className="mt-2">New applications do not request an Aadhaar image. Images uploaded with earlier applications remain in Cloudinary with authenticated, non-public delivery and are scheduled for deletion within 30 days of the original application. Other application and payment records may be retained separately where needed for recruitment, operational, accounting, or legal requirements.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Service providers and security</h2>
              <p className="mt-2">Application records are stored in MongoDB. Sensitive application fields are encrypted with AES-256-GCM before they are stored; the encryption key is configured separately on the backend. Authorized administrators can review application details; Aadhaar, PAN, UAN, account number, and IFSC are masked in the dashboard and CSV exports. Cloudinary retains only previously uploaded Aadhaar images with authenticated access, and Cashfree processes the application-fee payment. We use access controls and transmit data over HTTPS where configured, but no online service can guarantee absolute security.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Your choices</h2>
              <p className="mt-2">Providing the requested application details is required to submit an application. Candidate login is enabled only for an application with verified payment. You may request access, correction, or deletion of application information through the official Auric City Jobs support channel. Legal and accounting records may need to be retained where required by law.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#18362c]">Contact</h2>
              <p className="mt-2">For privacy questions or requests, use the official support contact provided by Auric City Jobs.</p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
