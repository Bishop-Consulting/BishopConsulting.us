'use client';

import Image from 'next/image';
import { useState } from 'react';

type Props = { src: string; fallback: string; alt: string; size: number };

export default function VendorMark({ src, fallback, alt, size }: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="vendor-mark" style={{ width: size }} role="img" aria-label={alt}>
      {!loaded && <Image src={fallback} width={size} height={size} alt="" />}
      <Image src={src} unoptimized referrerPolicy="no-referrer" alt="" width={size} height={size}
        style={{ opacity: loaded ? 1 : 0 }} onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />
    </span>
  );
}
