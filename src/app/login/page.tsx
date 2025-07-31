
import { Icons } from "@/components/icons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { LoginForm } from "@/components/auth/login-form";
import { SignupForm } from "@/components/auth/signup-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Tabs defaultValue="sign-in" className="w-full">
          <Card className="shadow-2xl">
            <CardHeader className="text-center">
              <div className="mb-4 flex justify-center">
                <Icons.logo className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="font-headline text-3xl">
                Culture Compass
              </CardTitle>
              <CardDescription>
                Navigate your organizational culture.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="sign-in">Sign In</TabsTrigger>
                <TabsTrigger value="create-account">Create Account</TabsTrigger>
              </TabsList>
              <TabsContent value="sign-in" className="pt-6">
                <LoginForm />
              </TabsContent>
              <TabsContent value="create-account" className="pt-6">
                <SignupForm />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>
      </div>
    </div>
  );
}
