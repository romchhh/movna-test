'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function PlacementTest3Redirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const queryString = searchParams.toString();
    router.replace(queryString ? `/placement_test?${queryString}` : '/placement_test');
  }, [router, searchParams]);

  return (
    <div style={{ background: '#C7D2DF', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div>Завантаження...</div>
    </div>
  );
}

export default function PlacementTest3Page() {
  return (
    <Suspense fallback={
      <div style={{ background: '#C7D2DF', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Завантаження...</div>
      </div>
    }>
      <PlacementTest3Redirect />
    </Suspense>
  );
}
