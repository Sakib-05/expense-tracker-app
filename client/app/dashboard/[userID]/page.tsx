import { Suspense } from "react";
import Dashboard from "@/components/pages/Dashboard";

type DashboardPageProps = {
  params: Promise<{ userID: string }>;
};

async function DashboardContent({ params }: DashboardPageProps) {
  const { userID } = await params;

  return <Dashboard userID={userID} />;
}

export default function DashboardPage({ params }: DashboardPageProps) {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <DashboardContent params={params} />
    </Suspense>
  );
}
