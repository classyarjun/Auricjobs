'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, LoaderCircle } from 'lucide-react';
import Navbar from '../../../../components/Navbar';
import apiClient from '../../../../lib/api';

export default function ApplicationSuccessPage() {
  const { applicationId } = useParams();
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('verifying');
  const [verificationMessage, setVerificationMessage] = useState('');

  const verifyPayment = useCallback(async () => {
    const token = sessionStorage.getItem(`auric-application:${applicationId}`);
    const orderId = sessionStorage.getItem(`auric-payment-order:${applicationId}`);
    if (!token) {
      setPaymentStatus('failed');
      setVerificationMessage('We could not verify this payment in the current browser session. Return to the application page and retry payment verification.');
      return;
    }

    setPaymentStatus('verifying');
    setVerificationMessage('');
    try {
      const { data } = await apiClient.post(
        '/payments/verify',
        { applicationId, ...(orderId ? { orderId } : {}) },
        { headers: { 'X-Application-Token': token } },
      );
      if (!data.success || data.paymentStatus !== 'paid') {
        setPaymentStatus('pending');
        setVerificationMessage('Payment is not confirmed yet. Please wait a moment and retry verification.');
        return;
      }

      sessionStorage.removeItem(`auric-payment-order:${applicationId}`);
      setPaymentStatus('paid');
    } catch (requestError) {
      setPaymentStatus(requestError.response?.status === 409 ? 'pending' : 'failed');
      setVerificationMessage(
        requestError.response?.data?.message ||
        'We could not verify the payment right now. Please retry in a moment.',
      );
    }
  }, [applicationId]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      verifyPayment();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [verifyPayment]);

  const downloadReceipt = async () => {
    const token = sessionStorage.getItem(`auric-application:${applicationId}`);
    if (!token) {
      setError('This browser session no longer has access to the receipt. Please use the same device and session used to apply.');
      return;
    }

    setDownloading(true);
    setError('');
    try {
      const response = await apiClient.get(
        `/applications/${encodeURIComponent(applicationId)}/receipt`,
        {
          headers: { 'X-Application-Token': token },
          responseType: 'blob',
        },
      );
      const url = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = `auric-city-jobs-receipt-${applicationId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      setError(requestError.response?.status === 409
        ? 'Payment is still being verified. Please retry in a moment.'
        : 'We could not download the receipt. Please retry.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <section className="rounded-2xl border border-[#e1e8e2] bg-white p-8 text-center shadow-sm sm:p-12">
          {paymentStatus === 'paid' ? (
            <>
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#3d7950]" />
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-[#52715f]">Payment verified</p>
              <h1 className="mt-2 text-3xl font-semibold text-[#18362c]">Application submitted</h1>
              <p className="mt-4 leading-7 text-[#65756d]">
                Your application payment has been verified. Download the receipt for your records.
              </p>
              <button
                type="button"
                onClick={downloadReceipt}
                disabled={downloading}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#234c3b] px-5 py-3 font-semibold text-white hover:bg-[#183d2e] disabled:opacity-60"
              >
                {downloading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                {downloading ? 'Preparing receipt…' : 'Download payment receipt'}
              </button>
              {error && <p role="alert" className="mt-4 text-sm text-[#8f3d37]">{error}</p>}
            </>
          ) : (
            <>
              {paymentStatus === 'verifying'
                ? <LoaderCircle className="mx-auto h-14 w-14 animate-spin text-[#52715f]" />
                : <AlertCircle className="mx-auto h-14 w-14 text-[#a06b2c]" />}
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-[#52715f]">
                {paymentStatus === 'verifying' ? 'Checking payment' : 'Payment not confirmed'}
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-[#18362c]">
                {paymentStatus === 'verifying' ? 'Please wait' : 'Your application is not submitted yet'}
              </h1>
              <p role="status" className="mt-4 leading-7 text-[#65756d]">
                {verificationMessage || 'We are checking your payment with Cashfree. This page will show the result when verification is complete.'}
              </p>
              {paymentStatus !== 'verifying' && (
                <button
                  type="button"
                  onClick={verifyPayment}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#234c3b] px-5 py-3 font-semibold text-white hover:bg-[#183d2e]"
                >
                  Retry payment verification
                </button>
              )}
            </>
          )}
          <div className="mt-7">
            <Link href="/" className="text-sm font-semibold text-[#315d43] underline">Return to job listings</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
