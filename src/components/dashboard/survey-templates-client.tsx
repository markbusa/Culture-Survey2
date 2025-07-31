
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Play, Edit, Trash2, Plus, Loader2 } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth as clientAuth } from "@/lib/firebase";
import { getUserRole } from "@/lib/auth";

type Template = {
  id: string;
  name: string;
  createdAt: Date | null;
  pillarCount: number;
  questionCount: number;
};

type SurveyTemplatesClientProps = {
  templates: Template[];
};

export function SurveyTemplatesClient({ templates }: SurveyTemplatesClientProps) {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(clientAuth, async (user) => {
      if (user) {
        const userRole = await getUserRole(user.uid);
        setRole(userRole);
      } else {
        setRole('interviewer'); // default to restrictive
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

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Survey Templates</CardTitle>
            <CardDescription>
            Manage your saved survey templates. Launch a new audit or edit an existing template.
            </CardDescription>
        </div>
        {role === 'super-admin' && (
            <Button onClick={() => router.push('/dashboard/survey/new')}>
                <Plus className="mr-2 h-4 w-4" />
                Create New Template
            </Button>
        )}
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Template Name</TableHead>
              <TableHead>Pillars</TableHead>
              <TableHead>Questions</TableHead>
              <TableHead>Date Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.map((template) => (
              <TableRow key={template.id}>
                <TableCell className="font-medium">{template.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{template.pillarCount}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{template.questionCount}</Badge>
                </TableCell>
                <TableCell>
                  {template.createdAt
                    ? format(template.createdAt, "PPP")
                    : "N/A"}
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="accent" size="sm" className="mr-2" asChild>
                        <Link href={`/dashboard/survey/take/${template.id}`}>
                            <Play className="mr-2 h-4 w-4" />
                            Take Survey
                        </Link>
                    </Button>
                  {role === 'super-admin' && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">More actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {templates.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  You haven't created any survey templates yet. <br/>
                  {role === 'super-admin' && "Click the button above to get started."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
