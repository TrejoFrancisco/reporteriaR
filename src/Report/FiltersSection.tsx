import React from "react";
import { getDataListFilters } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { FiltersInputs } from "./FiltersInputs";

export const FiltersSection = async ({ reportId }: { reportId: string }) => {
  const data = await getServerSession(authOptions);
  const response = await getDataListFilters(data?.user.access_token as string, {
    reporte: reportId as string,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
      <FiltersInputs dataFilters={response} />
    </div>
  );
};
