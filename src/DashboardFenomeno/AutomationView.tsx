import React from "react";
import { SectionMessages, ContainerAutomation, TitleSeccion } from "./styles";
import { SectionProtocolos } from "./SectionProtocolos";
import { SectionAlternatingFlow } from "./SectionAlternatingFlow";
import { SectionActiveQ01 } from "./SectionActiveQ01";
import { SectionActiveExecutive } from "./SectionActiveExecutive";
import { SectionRequestTracking } from "./SectionRequestTracking";
import { SectionMessageHistory } from "./SectionMessageHistory";
import { SectionLadas } from "./SectionLadas";

export const AutomationView = () => {
  return (
    <ContainerAutomation>
      <SectionProtocolos />
      <SectionAlternatingFlow />
      <SectionActiveQ01 />
      <SectionActiveExecutive />
      <SectionRequestTracking />
      <SectionMessageHistory />
      <SectionLadas />
    </ContainerAutomation>
  );
};
