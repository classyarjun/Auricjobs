'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BriefcaseBusiness, LoaderCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import apiClient from '../../lib/api';
import { useAuth } from '../../lib/authContext';

const fieldClass = 'mt-1.5 w-full rounded-lg border border-[#d6dfd8] px-3.5 py-3 text-sm text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15';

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
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-md rounded-2xl border border-[#e1e8e2] bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4eb] text-[#234c3b]">
              <BriefcaseBusiness className="h-6 w-6" />
            </span>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#18362c]">WELCOME</h1>
            <p className="mt-2 text-sm text-[#65756d]">LOGIN WITH AADHAAR</p>
            <p className="mt-2 text-sm text-[#65756d]">Enter the Aadhaar number and mobile from your application. Login is available after payment is verified.</p>
          </div>

          {error && (
            <p role="alert" className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-[#8f3d37]">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-[#34483c]">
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

            <label className="block text-sm font-medium text-[#34483c]">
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#234c3b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#183d2e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {submitting ? 'Checking details…' : 'Continue'}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
