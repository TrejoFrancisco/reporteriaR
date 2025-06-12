import { DashboardList } from "@/src/DashboardsList";

export default async function Dasboards({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", search = "" } = await searchParams;
  return (
    <DashboardList
      pageNumber={currentPage as string}
      search={search as string}
    />
  );
}
