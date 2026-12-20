'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BriefcaseBusiness, LoaderCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import apiClient from '../../lib/api';
import { useAuth } from '../../lib/authContext';

const fieldClass = 'mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#718078] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15';

export default function CandidateLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await apiClient.post('/candidates/login', { aadhaarNumber, mobile });
      if (typeof response.data?.user?.name !== 'string' || !response.data.user.name.trim()) {
        setError('Could not load your profile. Please try again.');
        toast.error('Could not load your profile. Please try again.');
        return;
      }
      localStorage.removeItem('token');
      login(response.data.user);
      toast.success('Login successful.');
      router.replace('/');
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Details do not match our records.';
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-md overflow-hidden rounded-3xl border border-[#e1e8e2] bg-white shadow-xl shadow-emerald-100/70">
          <div className="bg-gradient-to-br from-[#16a36a] to-[#102f29] px-6 py-6 text-white sm:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-50">
              <BriefcaseBusiness className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              Candidate portal
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Candidate sign in</h1>
            <p className="mt-1 text-sm text-emerald-100">
              Access your Auric City Jobs application profile.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <p className="mb-5 text-sm leading-6 text-[#65756d]">
              Enter the Aadhaar number and mobile from your application. Login is available after payment is verified.
            </p>

            {error && (
              <p role="alert" className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-[#8f3d37]">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                Aadhaar number
                <input
                  type="text"
                  value={aadhaarNumber}
                  onChange={(event) => setAadhaarNumber(event.target.value.replace(/\D/g, '').slice(0, 12))}
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={12}
                  required
                  className={fieldClass}
                  placeholder="12-digit Aadhaar number"
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                Mobile number
                <input
                  type="tel"
                  value={mobile}
                  onChange={(event) => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))}
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  required
                  className={fieldClass}
                  placeholder="10-digit mobile number"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Checking details…' : 'Continue'}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
