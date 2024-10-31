import { LogsView } from "@/src/DashboardFenomeno/LogsView/LogsView";

export default async function Logs({
  searchParams,
}: {
  params: { logs: string[] };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams.currentPage || "";
  const order = searchParams.order || "";

  return <LogsView currenPage={currentPage} order={order} />;
}
