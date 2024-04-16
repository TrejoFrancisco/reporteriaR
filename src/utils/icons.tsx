import React from "react";

import AssessmentIcon from "@mui/icons-material/Assessment";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InfoIcon from "@mui/icons-material/Info";
import ReportGmailerrorredIcon from "@mui/icons-material/ReportGmailerrorred";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import WebIcon from "@mui/icons-material/Web";

export const IconsSideBar = ({ nameIcon }: { nameIcon: string }) => {
  const choseIcon = () => {
    switch (nameIcon) {
      case "AssessmentIcon":
        return (
          <AssessmentIcon
            style={{
              color: "#fff",
            }}
          />
        );
      case "CatchingPokemonIcon":
        return (
          <CatchingPokemonIcon
            style={{
              color: "#fff",
            }}
          />
        );
      case "DashboardIcon":
        return (
          <DashboardIcon
            style={{
              color: "#fff",
            }}
          />
        );

      case "InfoIcon":
        return (
          <InfoIcon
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
      case "SpaceDashboardOutlinedIcon":
        return (
          <SpaceDashboardOutlinedIcon
            style={{
              color: "#fff",
            }}
          />
        );

      case "WebIcon":
        return (
          <WebIcon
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
