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
import { getAllSurveySubmissions } from "@/lib/data";
import { format } from 'date-fns';

export default async function SurveySubmissionsPage() {
    const submissions = await getAllSurveySubmissions();
  return (
      <Card>
        <CardHeader>
          <CardTitle>Survey Submissions</CardTitle>
          <CardDescription>
            A list of all completed survey submissions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Interviewee Name</TableHead>
                <TableHead>Organisation</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Submission Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.map((submission) => (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium">{submission.intervieweeName}</TableCell>
                  <TableCell>{submission.organisationName}</TableCell>
                  <TableCell>{submission.role}</TableCell>
                  <TableCell className="text-right">
                    {submission.submittedAt ? format(submission.submittedAt, 'PPP p') : 'N/A'}
                  </TableCell>
                </TableRow>
              ))}
               {submissions.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No submissions yet.
                    </TableCell>
                </TableRow>
               )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
  );
}
