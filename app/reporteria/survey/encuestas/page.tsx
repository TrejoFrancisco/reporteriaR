
import { TableEncuestas } from "@/src/Survey/TableEncuestas";

export default async function SurveyEncuestas({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams?.currentPage || "";
  const search = searchParams?.search || "";

  return <TableEncuestas currentPage={currentPage} search={search} />;
}
