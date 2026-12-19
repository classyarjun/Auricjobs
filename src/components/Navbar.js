'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ChevronDown, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../lib/authContext';
import UserAvatar from './UserAvatar';

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const displayName = typeof user?.name === 'string' && user.name.trim() ? user.name.trim() : 'Account';

  useEffect(() => {
    if (!profileMenuOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setProfileMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [profileMenuOpen]);

  const handleLogout = async () => {
    setProfileMenuOpen(false);
    await logout();
    router.replace('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e1e8e2] bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3.5 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center text-[#18362c]" aria-label="Auric City Jobs home">
          <span className="relative block h-10 w-[140px] overflow-hidden sm:h-12 sm:w-[190px]">
            <Image
              src="/Auriclogo.png"
              alt=""
              fill
              sizes="(max-width: 640px) 140px, 190px"
              priority
              className="scale-[1.35] object-cover"
            />
          </span>
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {!user && (
            <Link
              href="/login"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#d6dfd8] px-2.5 text-xs font-semibold text-[#234c3b] transition hover:bg-[#edf4eb] sm:px-4 sm:text-sm"
            >
              Login
            </Link>
          )}
          <Link
            href="/#jobs"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#234c3b] px-2.5 text-xs font-semibold text-white transition hover:bg-[#183d2e] sm:px-4 sm:text-sm"
          >
            Apply Now
          </Link>
          {user && (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                aria-expanded={profileMenuOpen}
                aria-controls="navbar-profile-menu"
                aria-label={`Profile options for ${displayName}`}
                onClick={() => setProfileMenuOpen((open) => !open)}
                className="inline-flex min-h-10 max-w-[9.5rem] items-center gap-1 rounded-lg border border-[#d6dfd8] px-1.5 transition hover:bg-[#edf4eb] sm:max-w-none sm:gap-2 sm:px-2"
              >
                <UserAvatar
                  key={`${displayName}-${user.profilePhoto || user.profileImage || ''}`}
                  user={user}
                />
                <span className="max-w-[4.5rem] truncate text-xs font-semibold text-[#18362c] sm:max-w-[9rem] sm:text-sm">
                  {displayName}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#52645a]" aria-hidden="true" />
              </button>
              {profileMenuOpen && (
                <div
                  id="navbar-profile-menu"
                  className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-[#e1e8e2] bg-white p-2 shadow-lg"
                  aria-label="Profile actions"
                >
                  <div className="border-b border-[#edf1ed] px-3 py-2">
                    <p className="text-xs text-[#65756d]">Signed in as</p>
                    <p className="truncate text-sm font-semibold text-[#18362c]">{displayName}</p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#34483c] hover:bg-[#f4f7f4]"
                  >
                    <UserRound className="h-4 w-4" aria-hidden="true" />
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#8f3d37] hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
