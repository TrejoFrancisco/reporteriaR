import { Suspense } from "react";

import TableSkeleton from "@/src/Skeleton";
import { LadasTable } from "./LadasTable";
import { SectionButtons } from "./SectionButtons";


export const SectionLadas = ({currenPage, order}: {currenPage: string, order: string}) => {


  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <div className="w-full h-auto flex items-end justify-between">
        <h2 className="text-2xl font-semibold w-3/5" >
          Ladas
        </h2>
        <SectionButtons />
      </div>
      <Suspense fallback={<TableSkeleton />} key={currenPage + order}>
        <LadasTable order={order} pageNumber={currenPage} />
      </Suspense>
    </div>
  );
};
