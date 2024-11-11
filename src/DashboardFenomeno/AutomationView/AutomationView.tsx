import { SectionAutomation } from "./SectionAutomation";
import { getAutomatizaciones } from "@/src/services/api/phenomenon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { ApiResponse } from "./interfaces";
import { SectionProtocolo } from "./SectionProtocolos";
import { SkeletonAutomation } from "./SectionProtocolos/SkeletonAutomation";

export const AutomationView = async () => {
  const data = await getServerSession(authOptions);

  const listAutomatizaciones: ApiResponse = await getAutomatizaciones(
    data?.user.access_token as string
  );

  if (!listAutomatizaciones) {
    return (
      <div className="w-full h-96 flex justify-center bg-slate-200 items-center">
        Hubo un error. Inténtelo de nuevo.
      </div>
    );
  }
  return (
    <div className="w-full h-full flex flex-wrap justify-between">
      <SectionAutomation {...listAutomatizaciones.data.AutomIVR} />
      <SectionAutomation {...listAutomatizaciones.data.AutomFenNat} />
      <SectionAutomation {...listAutomatizaciones.data.AutomFlujosAlt} />
      <SectionProtocolo {...listAutomatizaciones.data.AutomProtocolos} />
    </div>
  );
};
