
import { getGeneratedReports } from "@/lib/data";
import { ReportsClient } from "@/components/dashboard/reports-client";

export default async function ReportsPage() {
  const reports = await getGeneratedReports();
  
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Reports
        </h2>
        <p className="text-muted-foreground">
          Download and manage your generated reports.
        </p>
      </div>
      <ReportsClient reports={reports} />
    </div>
  );
}
