import { SectionMessageHistory } from "@/src/DashboardFenomeno/FlowView/SectionMessageHistory";

export default async function Mensajes({
  searchParams,
}: {
  params: { logs: string[] };
  searchParams: { [key: string]: string | undefined };
}) {

  const currentPage = searchParams.currentPage || "";
  const order = searchParams.order || "";
  return <SectionMessageHistory currenPage={currentPage} order={order} />;
}
