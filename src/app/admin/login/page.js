'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, LoaderCircle, LockKeyhole, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Navbar from '../../../components/Navbar';
import { useAuth } from '../../../lib/authContext';
import { useLogin } from '../../../lib/hooks';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const loginMutation = useLogin();

  const handlePasswordLogin = (event) => {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }

    loginMutation.mutate(
      { email: email.trim().toLowerCase(), password },
      {
        onSuccess: (data) => {
          toast.success('Login successful!');
          if (data.token) localStorage.setItem('token', data.token);
          login(data.user);
          router.replace(data.user?.isAdmin ? '/admin' : '/');
        },
        onError: (requestError) => {
          const message = requestError.response?.data?.message || 'Login failed';
          setError(message);
          toast.error(message);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-md overflow-hidden rounded-3xl border border-[#e1e8e2] bg-white shadow-xl shadow-emerald-100/70">
          <div className="bg-gradient-to-br from-[#16a36a] to-[#102f29] px-6 py-6 text-white sm:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-50">
              <ShieldCheck className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              Restricted portal
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Admin sign in</h1>
            <p className="mt-1 text-sm text-emerald-100">
              Access Auric City Jobs openings and candidate submissions.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {error && (
              <p role="alert" className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-[#8f3d37]">
                {error}
              </p>
            )}

            <form onSubmit={handlePasswordLogin} className="space-y-5">
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                  className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#718078] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  placeholder="admin@auricjobs.com"
                />
              </label>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Password
                  <div className="relative mt-1.5">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete="current-password"
                      required
                      className="w-full rounded-lg border border-[#d6dfd8] bg-white py-3 pl-3.5 pr-11 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#718078] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#65756d] transition hover:bg-[#edf4eb] hover:text-[#18362c]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loginMutation.isPending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                )}
                {loginMutation.isPending ? 'Signing in…' : 'Sign in to workspace'}
              </button>
            </form>

            <div className="mt-6 border-t border-[#edf1ed] pt-5 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315d43] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to job listings
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
