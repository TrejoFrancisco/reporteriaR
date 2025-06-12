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

export default async  function Mensajes({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", order = "" } = await searchParams;
  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex items-end justify-between">
        <h2 className="text-2xl font-semibold w-3/5">Historico de mensajes</h2>
        <SectionButtons />
      </div>

      <Suspense
        fallback={<TableSkeleton />}
        key={(currentPage as string) + (order as string)}
      >
        <ContainerGrid
          order={order as string}
          pageNumber={currentPage as string}
        />
        <MessageHistoryTable
          order={order as string}
          pageNumber={currentPage as string}
        />
      </Suspense>
    </div>
  );
}
