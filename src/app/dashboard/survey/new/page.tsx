
import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { cookies } from 'next/headers';
import { auth } from '@/lib/firebase-admin';
import { getUserRole } from "@/lib/auth";


// In a real app, this would come from an authentication context
async function getServerSideUserRole() {
    const cookieStore = cookies();
    const token = cookieStore.get('firebase-auth-token')?.value;

    if (!token) {
        return 'interviewer'; // Default to restrictive role
    }

    try {
        // We don't need to verify the token here because the middleware already did it.
        // We just need to decode it to get the UID.
        const decodedToken = await auth.verifyIdToken(token, true);
        return await getUserRole(decodedToken.uid);
    } catch (error) {
        console.error("Error verifying token in survey page:", error);
        return 'interviewer';
    }
}


export default async function NewSurveyPage() {
    const role = await getServerSideUserRole();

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
