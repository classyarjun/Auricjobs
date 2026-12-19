'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';

export default function PartnerLogo({ name, logo, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div
        className={`flex items-center justify-center gap-2 text-[#65756d] ${className}`}
        role="img"
        aria-label={`Logo unavailable for ${name}`}
      >
        <Building2 className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-xs font-medium">Logo unavailable</span>
      </div>
    );
  }

  return (
    <div className={`relative mx-auto ${className}`}>
      <Image
        src={logo}
        alt={`${name} logo`}
        fill
        sizes="(max-width: 640px) 150px, 200px"
        loading="lazy"
        className="object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
