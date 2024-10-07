import Pagination from "@mui/material/Pagination";
import { DataReportResponse, ListResportsProps, Report } from "./interfaces";
import Grow from "@mui/material/Grow";
import { ReportDetailLink } from "./ReportDetailLink";
import { getDataReport } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";

export const ContainerGrid = async ({
  pageNumber,
  search,
}: ListResportsProps) => {
  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };
  const listReports: DataReportResponse = await getDataReport(
    data?.user.access_token as string,
    paramsToGetData
  );

  return (
    <div className="w-full flex justify-evenly flex-wrap px-6 b2g-slate-500 gap-y-4 items-start lg:hidden">
      {listReports?.Reportes?.map((report, index) => (
        <Grow
          key={report.FIIDREPORTE}
          in={true}
          style={{ transformOrigin: "0 0 0" }}
          {...{ timeout: index * 100 }}
        >
          <div className="w-80 h-80 bg-white p-4 border-t-[#5BA0C3] rounded-md border-t-2 shadow-[rgba(114,_117,_120,_0.14)_0px_9px_16px,_rgba(179,_181,_183,_0.38)_0px_2px_2px] flex flex-col gap-2 items-center justify-around">
            <h3 className="w-8 h-8 bg-[#5BA0C3] text-white rounded-full flex items-center justify-center">
              {report.FIIDREPORTE}
            </h3>

            <span className="font-semibold text-[#5BA0C3]">
              {report.FCNOMBREREPORTE}
            </span>
            <span className="font-semibold">{report.FCDESCRIPCION}</span>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Usuario creador:
              </span>
              <span className="font-semibold">{report.FIIDUSUARIOCREADOR}</span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Nombre de grupo:
              </span>
              <span className="font-semibold">{report.FCNOMBREGRUPO}</span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Fecha de creación:
              </span>
              <span className="font-semibold">{report.FDFECHACREACION}</span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Fecha actualización:
              </span>
              <span className="font-semibold">
                {report.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
              </span>
            </div>

            <ReportDetailLink
              id={report.FIIDREPORTE}
              reportName={report.FCNOMBREREPORTE}
            />
          </div>
        </Grow>
      ))}

      <div className="w-full h-20 flex justify-center items-center">
        <Pagination
          count={listReports?.TotalPages}
          // onChange={handleChange}
          page={Number(pageNumber)}
          color="secondary"
        />
      </div>
    </div>
  );
};
