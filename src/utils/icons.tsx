import React from "react";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import ReportGmailerrorredIcon from "@mui/icons-material/ReportGmailerrorred";

export const IconsSideBar = ({ nameIcon }: { nameIcon: string }) => {
  const choseIcon = () => {
    switch (nameIcon) {
      case "SpaceDashboardOutlinedIcon":
        return (
          <SpaceDashboardOutlinedIcon
            style={{
              color: "#fff",
            }}
          />
        );

      case "ReportGmailerrorredIcon":
        return (
          <ReportGmailerrorredIcon
            style={{
              color: "#fff",
            }}
          />
        );
      default:
        return (
          <SpaceDashboardOutlinedIcon
            style={{
              color: "#fff",
            }}
          />
        );
    }
  };
  return choseIcon();
};
