'use client';

import { Suspense } from 'react';
import PlacementTest3Content from './PlacementTest3Content';

export default function PlacementTest3Page() {
  return (
    <Suspense fallback={
      <div style={{ background: '#C7D2DF', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Завантаження...</div>
      </div>
    }>
      <PlacementTest3Content />
    </Suspense>
  );
}
