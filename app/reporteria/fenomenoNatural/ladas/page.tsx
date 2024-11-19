import { SectionLadas } from "@/src/DashboardFenomeno/FlowView/SectionLadas";

export default async function Ladas({
  searchParams,
}: {
  params: { logs: string[] };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams.currentPage || "";
  const order = searchParams.order || "";
  return <SectionLadas currenPage={currentPage} order={order} />;
}
