
'use client';

import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import { getUserRole } from "@/lib/auth";

export default function NewSurveyPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [role, setRole] = useState<'super-admin' | 'interviewer' | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            if (user) {
                getUserRole(user.uid).then(userRole => {
                    setRole(userRole);
                    setLoading(false);
                });
            } else {
                // If no user, redirect to login (although AuthProvider should handle this)
                router.push('/login');
            }
        }
    }, [user, authLoading, router]);


    if (loading || authLoading) {
        return (
            <div className="flex h-full w-full items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (role !== 'super-admin') {
         return (
            <Card className="m-auto mt-8 max-w-lg text-center">
                <CardHeader>
                    <CardTitle className="flex justify-center">
                        <ShieldAlert className="h-12 w-12 text-destructive"/>
                    </CardTitle>
                    <CardTitle>Access Denied</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">You do not have permission to access this page. This feature is for Super Admins only.</p>
                </CardContent>
            </Card>
        )
    }
    
    return (
        <SurveyBuilder />
    );
}
