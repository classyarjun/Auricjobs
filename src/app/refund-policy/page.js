import Navbar from '../../components/Navbar';

export const metadata = { title: 'Refund policy' };

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-[#f5faf7]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <article className="rounded-2xl border border-[#dce8df] bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-semibold text-[#13251d]">Refund policy</h1>
          <p className="mt-2 text-sm text-[#718078]">Auric City Jobs · Last updated December 13, 2026</p>
          <div className="mt-8 space-y-7 text-sm leading-7 text-[#58675f]">
            <section>
              <h2 className="text-lg font-semibold text-[#13251d]">Application fee</h2>
              <p className="mt-2">The application fee shown before checkout is charged per application. The fee covers processing of the online application and is not a payment for employment or a guarantee of selection.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#13251d]">Refund requests</h2>
              <p className="mt-2">If a payment was duplicated, charged but not verified, or made for an application that could not be submitted because of a technical issue, contact the official Auric City Jobs support channel with the order or receipt number. Requests are reviewed individually and refunds, when approved or required by law, are returned through the original payment method.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-[#13251d]">Payment provider</h2>
              <p className="mt-2">Cashfree processes payments and may take additional time to reflect a refund in your account. For an unresolved payment status, allow time for provider confirmation before retrying payment.</p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
