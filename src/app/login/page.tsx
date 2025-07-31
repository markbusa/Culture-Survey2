
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/auth/login-form';
import { SignupForm } from '@/components/auth/signup-form';
import { Icons } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <Icons.logo className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground font-headline">
                Welcome to Culture Compass
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
                Sign in to your account or create one to get started.
            </p>
        </div>
        <Card className="w-full">
            <CardContent className="p-6">
                <Tabs defaultValue="sign-in" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="sign-in">Sign In</TabsTrigger>
                        <TabsTrigger value="create-account">Create Account</TabsTrigger>
                    </TabsList>
                    <TabsContent value="sign-in">
                        <CardHeader className="p-0 pt-6">
                            <CardTitle>Sign In</CardTitle>
                            <CardDescription>
                                Enter your credentials to access your account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 pt-6">
                             <LoginForm />
                        </CardContent>
                    </TabsContent>
                    <TabsContent value="create-account">
                         <CardHeader className="p-0 pt-6">
                            <CardTitle>Create an account</CardTitle>
                            <CardDescription>
                                Enter your email below to create your account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 pt-6">
                            <SignupForm />
                        </CardContent>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
