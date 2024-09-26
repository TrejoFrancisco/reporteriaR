import { DashboardList } from "@/src/DashboardsList";

export default async function Dasboards({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams?.currentPage || "";
  const search = searchParams?.search || "";
  return (
      <DashboardList pageNumber={currentPage} search={search} />
  );
}
