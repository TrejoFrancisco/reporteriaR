import { LogsView } from "@/src/DashboardFenomeno/LogsView/LogsView";

export default async function Logs({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", order = "" } = await searchParams;

  return (
    <LogsView currenPage={currentPage as string} order={order as string} />
  );
}
