import { SectionAutomation } from "./SectionAutomation";
import { SectionPhenomenon } from "./SectionPhenomenom";
import { SectionAlternatesFlows } from "./SectionAlternatesFlows";
import { getAutomatizaciones } from "@/src/services/api/phenomenon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { ApiResponse } from "./interfaces";
import { SectionProtocolo } from "./SectionProtocolos";

export const AutomationView = async () => {
  const data = await getServerSession(authOptions);

  const listAutomatizaciones: ApiResponse = await getAutomatizaciones(
    data?.user.access_token as string
  );

  return (
    <div className="w-full h-full flex flex-wrap justify-between">
      <SectionAutomation {...listAutomatizaciones.data.AutomIVR} />
      <SectionAutomation {...listAutomatizaciones.data.AutomFenNat} />
      <SectionAutomation {...listAutomatizaciones.data.AutomFlujosAlt} />
      <SectionProtocolo {...listAutomatizaciones.data.AutomProtocolos} />
    </div>
  );
};
