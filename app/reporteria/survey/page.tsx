import { DashboardSurvey } from "@/src/Survey";

export default async function Survey({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams?.currentPage || "";
  const search = searchParams?.search || "";

  return <DashboardSurvey />;
}
