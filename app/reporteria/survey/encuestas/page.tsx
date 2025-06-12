import { TableEncuestas } from "@/src/Survey/TableEncuestas";

export default async function SurveyEncuestas({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", search = "" } = await searchParams;

  return (
    <TableEncuestas
      currentPage={currentPage as string}
      search={search as string}
    />
  );
}
