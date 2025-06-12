import { DashboardSurvey } from "@/src/Survey";

export default async function Survey({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
 const { currentPage = "1", search = "" } = await searchParams;

  return <DashboardSurvey />;
}
