
'use client';

import { Loader2 } from 'lucide-react';

// AuthProvider now handles all redirects.
// This page just needs to exist to handle the root route.
export default function HomePage() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
    </div>
  );
}
