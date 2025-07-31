
'use client';

import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

// In a real app, this would come from an authentication context
const useUserRole = () => {
    return 'super-admin'; // or 'super-admin'
}

export default function NewSurveyPage() {
    const role = useUserRole();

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
