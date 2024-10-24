import { ListReports } from "@/src/Reports";

export default async function Reports({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | undefined };
}) {
  
  const currentPage = searchParams?.currentPage || "";
  const search = searchParams?.search || "";

  return <ListReports pageNumber={currentPage} search={search} />;
}
