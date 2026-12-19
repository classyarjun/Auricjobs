'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function UserAvatar({ user, size = 'normal' }) {
  const [imageFailed, setImageFailed] = useState(false);
  const name = typeof user?.name === 'string' && user.name.trim() ? user.name.trim() : 'Account';
  const photo = [user?.profilePhoto, user?.profileImage].find(
    (value) => typeof value === 'string' && /^(https?:\/\/|data:image\/(?:jpeg|png|gif|webp);base64,)/i.test(value),
  );
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const sizeClass = size === 'large'
    ? 'h-20 w-20 text-xl'
    : 'h-8 w-8 text-xs sm:h-9 sm:w-9';

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#edf4eb] font-bold text-[#234c3b] ${sizeClass}`}>
      {photo && !imageFailed ? (
        <Image
          src={photo}
          alt=""
          fill
          sizes={size === 'large' ? '80px' : '36px'}
          unoptimized
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}
