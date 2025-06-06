import { Suspense } from "react";
import { DropDownOrder } from "./DropDownOrder";
import { LogsHistoryTable } from "./LogsHistoryTable";
import TableSkeleton from "@/src/Skeleton";

export const LogsView = ({currenPage, order}: {currenPage: string, order: string}) => {

  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex item justify-between">
        <h2 className="text-2xl font-semibold">Histórico de Logs</h2>
        <DropDownOrder />
      </div>
      <Suspense fallback={<TableSkeleton />} key={currenPage + order}>
        <LogsHistoryTable order={order} pageNumber={currenPage} />
      </Suspense>
    </div>
  );
};
