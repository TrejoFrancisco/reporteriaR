import React from "react";
import { ReportViewProps } from "./interface";
import { FiltersInputs } from "./FiltersInputs";

export const ReportView = ({reportId, reportName}:ReportViewProps) => {
  return (
    <div className="p-6 space-y-6 grid grid-rows-[auto_auto_1fr_60px]">
      <h1 className="text-2xl font-bold text-[#1b2f6b] mb-2">{reportName}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
        <FiltersInputs />
      </div>
    </div>
  );
};
