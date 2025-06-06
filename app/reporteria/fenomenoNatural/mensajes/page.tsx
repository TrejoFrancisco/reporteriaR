// import { SectionMessageHistory } from "@/src/DashboardFenomeno/FlowView/SectionMessageHistory";
import { ContainerGrid } from "@/src/DashboardFenomeno/FlowView/SectionMessageHistory/ContainerGrid";
import MessageHistoryTable from "@/src/DashboardFenomeno/FlowView/SectionMessageHistory/MessageHistoryTable";
import { SectionButtons } from "@/src/DashboardFenomeno/FlowView/SectionMessageHistory/SectionButtons";
import TableSkeleton from "@/src/Skeleton";
// import dynamic from "next/dynamic";
import { Suspense } from "react";

// const DynamicHeader = dynamic(
//   () => import("@/src/DashboardFenomeno/FlowView/SectionMessageHistory"),
//   {
//     loading: () => <p>Loading...</p>,
//   }
// );

export default function Mensajes({
  searchParams,
}: {
  params: { logs: string[] };
  searchParams: { [key: string]: string | undefined };
}) {
  const currentPage = searchParams.currentPage || "";
  const order = searchParams.order || "";
  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex items-end justify-between">
        <h2 className="text-2xl font-semibold w-3/5">Historico de mensajes</h2>
        <SectionButtons />
      </div>

      <Suspense fallback={<TableSkeleton />} key={currentPage + order}>
        <ContainerGrid order={order} pageNumber={currentPage} />
        <MessageHistoryTable order={order} pageNumber={currentPage} />
      </Suspense>
    </div>
  );
}
