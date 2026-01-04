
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Play, Edit, Trash2, Plus, Loader2 } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../auth/auth-provider";
import { useEffect, useState, useTransition } from "react";
import { getUserRole } from "@/lib/auth";
import { deleteSurveyTemplateAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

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
  const { user, loading: authLoading } = useAuth();
  const [role, setRole] = useState<'super-admin' | 'interviewer' | null>(null);
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      getUserRole(user).then(setRole);
    }
  }, [user]);
  
  const handleDelete = (template: Template) => {
    setDeletingId(template.id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!deletingId) return;

    startTransition(async () => {
      const result = await deleteSurveyTemplateAction(deletingId);
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Survey has been deleted.",
        });
      }
      setShowDeleteDialog(false);
      setDeletingId(null);
    });
  };

  if (authLoading) {
    return (
        <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
              <CardTitle>Surveys</CardTitle>
              <CardDescription>
              Manage your saved surveys. Launch a new audit or edit an existing survey.
              </CardDescription>
          </div>
          {role === 'super-admin' && (
              <Button onClick={() => router.push('/dashboard/survey/new')}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Survey
              </Button>
          )}
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Survey Name</TableHead>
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
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/survey/edit/${template.id}`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => handleDelete(template)}
                          disabled={template.id === 'default'}
                        >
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
                    You haven't created any surveys yet. <br/>
                    {role === 'super-admin' && "Click the button above to get started."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              survey and any associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isPending}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
