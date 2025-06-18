import { ListReports } from "@/src/Reports";
import { SearchReport } from "@/src/Reports/SearchReport";
import TableSkeleton from "@/src/Skeleton";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import { Suspense } from "react";

export default async function Reports({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", search = "" } = await searchParams;

  return (
    <div className="grid grid-rows-[auto_1fr] grid-cols-1 justify-center relative w-full h-full p-6">
      <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 rounded-xl mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <div className="p-3 bg-[#4479B4]/20 rounded-lg flex items-center justify-center">
            <InsertChartIcon
              sx={{
                fontSize: "2.5rem",
                color: "#4479B4",

                "@media (max-width: 640px)": {
                  fontSize: "2rem",
                },
              }}
            />
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Reportes
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md">
              Todos los reportes disponibles en el sistema
            </p>
          </div>
        </div>

        <div className="w-full sm:w-auto mt-2 sm:mt-0">
          <SearchReport />
        </div>
      </div>
      
      <Suspense
        fallback={<TableSkeleton />}
        key={((search as string) + currentPage) as string}
      >
        <ListReports
          pageNumber={currentPage as string}
          search={search as string}
        />
      </Suspense>
    </div>
  );
}
