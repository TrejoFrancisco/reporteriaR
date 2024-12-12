import React from "react";

import AssessmentIcon from "@mui/icons-material/Assessment";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InfoIcon from "@mui/icons-material/Info";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import ReportGmailerrorredIcon from "@mui/icons-material/ReportGmailerrorred";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import WebIcon from "@mui/icons-material/Web";
import ReceiptIcon from "@mui/icons-material/Receipt";

export const IconsSideBar = ({
  nameIcon,
  rotate,
}: {
  nameIcon: string;
  rotate?: string;
}) => {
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

      case "KeyboardArrowRightIcon":
        return (
          <KeyboardArrowRightIcon
            style={{
              color: "#fff",
              rotate: rotate,
              transition: "rotate 0.2s ease-in",
            }}
          />
        );
      case "ReceiptIcon":
        return (
          <ReceiptIcon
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
