"use client";

import { useState } from "react";
import { Box } from "@/src/styles";
import { InputSelect } from "../Input/Select/InputSelect";
import { OptionsView } from "./constans";
import { FlowView } from "./FlowView/FlowView";
import { SelectChangeEvent } from "@mui/material/Select";
import { AutomationView } from "./AutomationView/AutomationView";
import { LogsView } from "./LogsView/LogsView";
import { TabsGeneral } from "../Tabs";
import { SectionMessageHistory } from "./FlowView/SectionMessageHistory";
import { SectionLadas } from "./FlowView/SectionLadas";

export const DashboardFenomeno = () => {
  const [numberView, setNumberView] = useState<number>(0);

  const OptionView = () => {
    switch (numberView) {
      case 0:
        return <FlowView />;
      case 1:
        return <AutomationView />;
      case 2:
        return <SectionMessageHistory />;
      case 3:
        return <SectionLadas />;
      case 4:
        return <LogsView />;
      default:
        return <FlowView />;
    }
  };

  return (
    <div className="w-full h-full grid-cols-1 content-start relative">
      <OptionView />
    </div>
  );
};
