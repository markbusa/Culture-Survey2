
'use client';

import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function NewSurveyPage() {
    const { role, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && role !== 'super-admin') {
            router.replace('/dashboard/survey/templates');
        }
    }, [role, loading, router]);
    
    if (loading || role !== 'super-admin') {
        return (
            <div className="flex h-full w-full items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    return (
        <SurveyBuilder />
    );
}
