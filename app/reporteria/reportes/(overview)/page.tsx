import { ListReports } from "@/src/Reports";
import { SearchReport } from "@/src/Reports/SearchReport";
import { Sekeleton } from "@/src/Skeleton";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import { Suspense } from "react";

export default function Reports({
  params,
  searchParams: { currentPage = "", search = "" },
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | undefined };
}) {
  return (
    <div className="grid grid-rows-[auto_1fr] grid-cols-1 justify-center relative w-full h-full p-6">
      <div className="grid w-full grid-rows-3 h-64 place-items-center md:grid-rows-1 md:grid-cols-10 md:h-28 md:justify-items-start xl:h-20 mb-4">
        <InsertChartIcon
          sx={{
            backgroundColor: "rgb(91, 160, 195, 0.2)",
            padding: 1,
            width: 70,
            height: 70,
            borderRadius: "6px",
            color: "rgb(91, 160, 195)",
          }}
        />
        <div className="flex flex-col items-center md:col-span-6 md:items-start content-start w-full">
          <h2 className="text-2xl font-bold">Reportes</h2>

          <h3 className="text-rgb(114, 117, 120)">
            Se muestran todos los reportes
          </h3>
        </div>
        <SearchReport />
      </div>
      <Suspense fallback={<Sekeleton />}>
        <ListReports pageNumber={currentPage} search={search} />
      </Suspense>
    </div>
  );
}
