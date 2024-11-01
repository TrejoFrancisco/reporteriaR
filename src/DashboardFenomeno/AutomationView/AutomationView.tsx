import { SectionIVR } from "./SectionIVR";
import { SectionPhenomenon } from "./SectionPhenomenom";
import { SectionAlternatesFlows } from "./SectionAlternatesFlows";

export const AutomationView = async () => {
  return (
    <div className="w-full h-full flex flex-col gap-y-5">
      <SectionIVR />
      <SectionPhenomenon />
      <SectionAlternatesFlows />
    </div>
  );
};
