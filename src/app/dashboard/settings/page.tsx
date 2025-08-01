
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ListChecks, UserPlus, ShieldAlert, Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect, useState, useActionState, useRef } from "react";
import { getUserRole } from "@/lib/auth";
import { addSuperAdminAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  error: '',
  success: '',
};

export default function SettingsPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [role, setRole] = useState<'super-admin' | 'interviewer' | null>(null);
    const [loading, setLoading] = useState(true);
    const [state, formAction, isPending] = useActionState(addSuperAdminAction, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);


    useEffect(() => {
        if (!authLoading) {
            if (user) {
                getUserRole(user).then(userRole => {
                    setRole(userRole);
                    setLoading(false);
                });
            } else {
                router.push('/login');
            }
        }
    }, [user, authLoading, router]);

    useEffect(() => {
      if (state.error) {
        toast({
          title: 'Error',
          description: state.error,
          variant: 'destructive',
        });
      }
      if (state.success) {
        toast({
          title: 'Success!',
          description: state.success,
        });
        formRef.current?.reset();
      }
    }, [state, toast]);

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
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Settings
        </h2>
        <p className="text-muted-foreground">
          Manage super admin access and application settings.
        </p>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-6 w-6" />
            Manage Super Admins
          </CardTitle>
          <CardDescription>
            Add new super admins by entering their email address. They must already have an account.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <form ref={formRef} action={formAction} className="flex gap-4 items-end">
                <div className="flex-1 space-y-2">
                    <Label htmlFor="email">Admin Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="new.admin@example.com" required/>
                </div>
                <Button type="submit" variant="accent" disabled={isPending}>
                   {isPending ? "Adding..." : "Add Super Admin"}
                </Button>
            </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListChecks className="h-6 w-6" />
            Question Banks
          </CardTitle>
          <CardDescription>
            Manage the questions for your culture audits. This feature is coming soon.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-end">
                <Button variant="outline" disabled>Manage Question Bank (Coming Soon)</Button>
            </div>
        </CardContent>
      </Card>

    </div>
  );
}
