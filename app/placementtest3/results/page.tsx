'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function PlacementTest3ResultsRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const queryString = searchParams.toString();
    router.replace(queryString ? `/results?${queryString}` : '/results');
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#C7D2DF' }}>
      <div>Завантаження...</div>
    </div>
  );
}

export default function PlacementTest3ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#C7D2DF' }}>
        <div>Завантаження...</div>
      </div>
    }>
      <PlacementTest3ResultsRedirect />
    </Suspense>
  );
}
