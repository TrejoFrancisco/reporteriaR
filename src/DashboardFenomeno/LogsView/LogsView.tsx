import { Suspense } from "react";
import { DropDownOrder } from "./DropDownOrder";
import { LogsHistoryTable } from "./LogsHistoryTable";
import { Sekeleton } from "@/src/Skeleton";

export const LogsView = async ({currenPage, order}: {currenPage: string, order: string}) => {

  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex item justify-between">
        <h2 className="text-2xl font-semibold">Histórico de Logs</h2>
        <DropDownOrder />
      </div>
      <Suspense fallback={<Sekeleton />}>
        <LogsHistoryTable order={order} pageNumber={currenPage} />
      </Suspense>
    </div>
  );
};
