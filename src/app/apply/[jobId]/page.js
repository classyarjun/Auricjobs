'use client';

import { useParams } from 'next/navigation';
import Script from 'next/script';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, BriefcaseBusiness, CheckCircle2, LoaderCircle, ShieldCheck } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import apiClient from '../../../lib/api';

export default function ApplyPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [loadingJob, setLoadingJob] = useState(true);
  const [cashfreeReady, setCashfreeReady] = useState(false);
  const [applicationFee, setApplicationFee] = useState(null);
  const [feeLoading, setFeeLoading] = useState(true);
  const [feeError, setFeeError] = useState('');
  const [application, setApplication] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiClient.get(`/jobs/${encodeURIComponent(jobId)}`)
      .then(({ data }) => {
        if (active) setJob(data.job);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'This job could not be found.');
      })
      .finally(() => {
        if (active) setLoadingJob(false);
      });
    return () => { active = false; };
  }, [jobId]);

  useEffect(() => {
    let active = true;
    apiClient.get('/payments/config')
      .then(({ data }) => {
        if (active) setApplicationFee(data);
      })
      .catch((requestError) => {
        if (active) setFeeError(requestError.response?.data?.message || 'Application fee could not be loaded.');
      })
      .finally(() => {
        if (active) setFeeLoading(false);
      });
    return () => { active = false; };
  }, []);

  const startPayment = async (applicationDetails) => {
    if (!cashfreeReady || typeof window.Cashfree !== 'function') {
      setError('Payment service is still loading. Please try again in a moment.');
      setProcessing(false);
      return;
    }

    setProcessing(true);
    setError('');
    try {
      const { data: order } = await apiClient.post(
        '/payments/create-order',
        { applicationId: applicationDetails.applicationId },
        { headers: { 'X-Application-Token': applicationDetails.applicationToken } },
      );
      sessionStorage.setItem(
        `auric-payment-order:${applicationDetails.applicationId}`,
        order.orderId,
      );
      const cashfree = window.Cashfree({
        mode: process.env.NEXT_PUBLIC_CASHFREE_ENV === 'production' ? 'production' : 'sandbox',
      });
      await cashfree.checkout({
        paymentSessionId: order.paymentSessionId,
        redirectTarget: '_self',
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'We could not complete the payment. Please try again.',
      );
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    setProcessing(true);
    setError('');
    try {
      const formData = new FormData(form);
      formData.set('jobId', jobId);
      const { data } = await apiClient.post('/applications', formData);
      const applicationDetails = {
        applicationId: data.applicationId,
        applicationToken: data.applicationToken,
        amount: data.amount,
      };
      sessionStorage.setItem(`auric-application:${data.applicationId}`, data.applicationToken);
      setApplication(applicationDetails);
      await startPayment(applicationDetails);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'We could not submit your details. Please try again.',
      );
      setProcessing(false);
    }
  };

  const paymentLoading = processing || !cashfreeReady;
  const feeLabel = Number(application?.amount ?? applicationFee?.amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Script
        src="https://sdk.cashfree.com/js/v3/cashfree.js"
        onLoad={() => setCashfreeReady(true)}
        onError={() => setError('Payment service could not be loaded. Please refresh and try again.')}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#52645a] hover:text-[#18362c]">
          <ArrowLeft className="h-4 w-4" /> Back to jobs
        </Link>

        <section className="mt-6 rounded-2xl border border-[#e1e8e2] bg-white p-6 shadow-sm sm:p-9">
          {loadingJob ? (
            <div className="flex items-center justify-center gap-3 py-12 text-[#65756d]">
              <LoaderCircle className="h-5 w-5 animate-spin" /> Loading job details…
            </div>
          ) : !job ? (
            <div className="py-10 text-center">
              <h1 className="text-xl font-semibold text-[#18362c]">Job unavailable</h1>
              <p className="mt-2 text-sm text-[#65756d]">{error}</p>
            </div>
          ) : (
            <>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#52715f]">
                <BriefcaseBusiness className="h-4 w-4" /> Application
              </p>
              <h1 className="mt-2 text-2xl font-semibold text-[#18362c] sm:text-3xl">{job.title}</h1>
              <p className="mt-2 text-sm text-[#65756d]">{job.department} · {job.location} · {job.employmentType}</p>
              <div className="my-7 border-t border-[#edf1ed]" />

              {application ? (
                <div className="rounded-xl border border-[#dce9d8] bg-[#f4f8f2] p-5">
                  <div className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#315d43]" />
                    <div>
                      <h2 className="font-semibold text-[#18362c]">Application details saved</h2>
                      <p className="mt-1 text-sm leading-6 text-[#65756d]">
                        Finish the INR {feeLabel} payment to submit your application. Your receipt will be available to download after verification.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={processing || !cashfreeReady || feeLoading || !applicationFee?.enabled}
                    onClick={() => startPayment(application)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#234c3b] px-5 py-3 font-semibold text-white hover:bg-[#183d2e] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {processing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                    Pay INR {feeLabel} and submit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-lg font-semibold text-[#18362c]">Personal details</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-[#34483c]">
                      Full name (as on Aadhaar)
                      <input name="applicantName" required minLength={2} maxLength={120} autoComplete="name" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      Mobile number
                      <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 9876543210" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      Date of birth
                      <input name="dateOfBirth" required type="date" autoComplete="bday" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      Email address
                      <input name="email" required type="email" maxLength={254} autoComplete="email" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                  </div>

                  <h2 className="pt-2 text-lg font-semibold text-[#18362c]">Identity and work details</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-[#34483c]">
                      Aadhaar number
                      <input name="aadhaarNumber" required inputMode="numeric" autoComplete="off" maxLength={14} placeholder="12-digit Aadhaar number" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      PAN number
                      <input name="panNumber" required autoComplete="off" maxLength={10} placeholder="ABCDE1234F" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 uppercase outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      UAN number <span className="font-normal text-[#718078]">(optional)</span>
                      <input name="uanNumber" inputMode="numeric" autoComplete="off" maxLength={14} placeholder="12-digit UAN, if available" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      Qualification / designation
                      <select name="qualification" required defaultValue="" className="mt-2 w-full rounded-lg border border-[#d6dfd8] bg-white px-3 py-2.5 outline-none focus:border-[#52715f]">
                        <option value="" disabled>Select an option</option>
                        <option value="HSC">HSC</option>
                        <option value="SSC">SSC</option>
                        <option value="Graduate">Graduate</option>
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Experience">Experience</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-[#34483c]">
                    Address
                    <textarea name="address" required minLength={5} maxLength={500} autoComplete="street-address" rows={3} className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                  </label>

                  <h2 className="pt-2 text-lg font-semibold text-[#18362c]">Bank details</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-[#34483c]">
                      Bank name
                      <input name="bankName" required minLength={2} maxLength={100} autoComplete="off" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c]">
                      Account number
                      <input name="bankAccountNumber" required inputMode="numeric" autoComplete="off" maxLength={18} className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]" />
                    </label>
                    <label className="block text-sm font-medium text-[#34483c] sm:col-span-2">
                      IFSC code
                      <input name="ifscCode" required autoComplete="off" maxLength={11} placeholder="11-character IFSC code" className="mt-2 w-full rounded-lg border border-[#d6dfd8] px-3 py-2.5 uppercase outline-none focus:border-[#52715f]" />
                    </label>
                  </div>

                  <label className="flex gap-3 text-sm leading-6 text-[#58675f]">
                    <input name="applicationDataConsent" type="checkbox" value="true" required className="mt-1 h-4 w-4 accent-[#234c3b]" />
                    <span>I consent to secure processing of my application details, including Aadhaar, PAN/UAN, date of birth, address, and bank details, for recruitment and application administration. See our <Link href="/privacy-policy" className="font-semibold text-[#315d43] underline">Privacy Policy</Link>.</span>
                  </label>

                  {error && <p role="alert" className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-[#8f3d37]">{error}</p>}

                  <div className="rounded-lg bg-[#f4f7f4] p-4 text-sm text-[#58675f]">
                    <div className="flex items-center gap-2 font-semibold text-[#18362c]">
                      <ShieldCheck className="h-4 w-4" />
                      {feeLoading ? 'Loading application fee…' : applicationFee?.enabled
                        ? `One-time application fee: INR ${feeLabel}`
                        : 'Applications are temporarily unavailable'}
                    </div>
                    <p className="mt-1">Payment is verified by Cashfree. Your application is submitted only after successful verification.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={processing || !cashfreeReady || feeLoading || !applicationFee?.enabled}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#234c3b] px-5 py-3 font-semibold text-white hover:bg-[#183d2e] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {processing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                    {processing ? 'Saving application…' : feeLoading ? 'Loading application fee…' : !applicationFee?.enabled ? 'Applications unavailable' : cashfreeReady ? 'Continue to payment' : 'Loading secure payment…'}
                  </button>
                </form>
              )}

              {application && error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-[#8f3d37]">{error}</p>}
              {!application && feeError && <p role="alert" className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-[#8f3d37]">{feeError}</p>}
              {!application && applicationFee && !applicationFee.enabled && <p role="status" className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">Applications are temporarily unavailable. Please try again later.</p>}
              {!cashfreeReady && !application && <p className="mt-4 text-center text-xs text-[#718078]">Loading secure payment…</p>}
              {paymentLoading && application && <p className="mt-3 text-center text-xs text-[#718078]">Connecting to Cashfree…</p>}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
