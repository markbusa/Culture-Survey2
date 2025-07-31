
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This component now simply redirects to the login page.
export default function RedirectToLogin() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login');
  }, [router]);

  return null; 
}
