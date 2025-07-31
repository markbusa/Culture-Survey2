
'use client';

import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getUserRole } from "@/lib/auth";

export default function NewSurveyPage() {
    const [role, setRole] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          const userRole = await getUserRole(user.uid);
          setRole(userRole);
        } else {
          setRole('interviewer'); // Default to restrictive role if not logged in
        }
        setLoading(false);
      });
      return () => unsubscribe();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    if (role !== 'super-admin') {
        return (
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><AlertTriangle className="text-destructive"/> Access Denied</CardTitle>
                    <CardDescription>
                       You do not have permission to create or edit survey templates.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">
                        This feature is available to Super Admins only. If you believe you should have access, please contact your administrator.
                    </p>
                    <Button asChild>
                        <Link href="/dashboard/survey/templates">
                            Back to Survey Templates
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <SurveyBuilder />
    );
}
