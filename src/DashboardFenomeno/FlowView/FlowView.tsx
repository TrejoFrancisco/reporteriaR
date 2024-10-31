

import React from "react";
import { SectionProtocolos } from "./SectionProtocolos";
import { SectionAlternatingFlow } from "./SectionAlternatingFlow";
import { SectionActiveQ01 } from "./SectionActiveQ01";
import { SectionActiveExecutive } from "./SectionActiveExecutive";
import { SectionRequestTracking } from "./SectionRequestTracking";

export const FlowView = () => {
  return (
    <div className="w-full flex flex-col gap-x-10">
      <SectionProtocolos />
      <SectionAlternatingFlow />
      <SectionActiveQ01 />
      <SectionActiveExecutive />
      <SectionRequestTracking />
    </div>
  );
};
