
'use client';

import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function NewSurveyPage() {
    const { role, loading } = useAuth();
    const router = useRouter();

    if (loading) {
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
