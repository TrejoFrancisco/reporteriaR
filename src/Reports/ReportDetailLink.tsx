import Link from "next/link";
import { ReportDetailLinkProps } from "./interfaces";
import LaunchIcon from "@mui/icons-material/Launch";

export const ReportDetailLink = ({ reportName, id }: ReportDetailLinkProps) => {
  return (
    <Link
      href={{
        pathname: `/reporteria/reportes/reporte`,
        query: { reportName: reportName, reportId: id },
      }}
    >
      <LaunchIcon sx={{ color: "rgb(91, 160, 195)", width: 24, height: 24 }} />
    </Link>
  );
};
