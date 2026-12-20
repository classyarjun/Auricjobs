'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BriefcaseBusiness, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import UserAvatar from '../../components/UserAvatar';
import { useAuth } from '../../lib/authContext';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, router, user]);

  return (
    <div className="min-h-screen bg-[#f5faf7]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/#jobs" className="inline-flex items-center gap-2 text-sm font-medium text-[#0b8d61] hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to jobs
        </Link>

        {loading || !user ? (
          <p className="mt-8 rounded-xl border border-[#dce8df] bg-white p-6 text-sm text-[#65756d]">
            Loading profile…
          </p>
        ) : (
          <section className="mt-6 rounded-2xl border border-[#dce8df] bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-col items-center text-center">
              <UserAvatar user={user} size="large" />
              <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#13251d]">
                {user.name || 'Your Profile'}
              </h1>
              <p className="mt-1 text-sm text-[#65756d]">
                {user.isAdmin ? 'Administrator account' : 'Candidate account'}
              </p>
            </div>

            <div className="mt-8 border-t border-[#edf1ed] pt-6">
              <h2 className="text-sm font-semibold text-[#13251d]">Profile details</h2>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#f5faf7] p-4">
                <BriefcaseBusiness className="h-5 w-5 shrink-0 text-[#0b8d61]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#65756d]">Name</p>
                  <p className="text-sm font-medium text-[#13251d]">{user.name || 'Not provided'}</p>
                </div>
              </div>
              {user.email && (
                <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#f5faf7] p-4">
                  <Mail className="h-5 w-5 shrink-0 text-[#0b8d61]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#65756d]">Email</p>
                    <p className="truncate text-sm font-medium text-[#13251d]">{user.email}</p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
