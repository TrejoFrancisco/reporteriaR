import LaunchIcon from "@mui/icons-material/Launch";
import Link from "next/link";

export const DashboardDetailLink = ({
  dashboardName,
}: {
  dashboardName: string;
}) => {
  return (
    <Link
      href={`${dashboardName}`}
      target="_blank"
      className="cursor-pointer"
    >
      <LaunchIcon sx={{ color: "rgb(91, 160, 195)", width: 24, height: 24 }} />
    </Link>
  );
};
