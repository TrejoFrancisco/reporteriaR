
import { Suspense } from "react";
import { ContainerGrid } from "./ContainerGrid";
import MessageHistoryTable from "./MessageHistoryTable";
import { SectionButtons } from "./SectionButtons";
import TableSkeleton from "@/src/Skeleton";

const SectionMessageHistory = ({currenPage, order}: {currenPage: string, order: string}) => {

  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex items-end justify-between">
        <h2 className="text-2xl font-semibold w-3/5" >
          Historico de mensajes
        </h2>
        <SectionButtons />
      </div>
      
      <Suspense fallback={<TableSkeleton />} key={currenPage + order}>
        <ContainerGrid order={order} pageNumber={currenPage} />
        <MessageHistoryTable order={order} pageNumber={currenPage} />
      </Suspense>
    </div>
  );
};

export default SectionMessageHistory