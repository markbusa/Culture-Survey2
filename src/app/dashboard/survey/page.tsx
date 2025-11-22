'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SurveyRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard/survey/surveys');
  }, [router]);

  return null;
}
