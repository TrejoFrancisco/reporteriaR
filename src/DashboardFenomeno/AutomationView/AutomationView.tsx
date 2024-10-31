"use client"

import React from "react";
import { ContainerAutomation } from "../styles";
import { SectionIVR } from "./SectionIVR";
import { SectionPhenomenon } from "./SectionPhenomenom";
import { SectionAlternatesFlows } from "./SectionAlternatesFlows";

export const AutomationView = () => {
  return (
    <ContainerAutomation>
      <SectionIVR />
      <SectionPhenomenon />
      <SectionAlternatesFlows />
    </ContainerAutomation>
  );
};
