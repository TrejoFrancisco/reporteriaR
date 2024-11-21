import { AutomationView } from "@/src/DashboardFenomeno/AutomationView/AutomationView";
import { SkeletonAutomation } from "@/src/DashboardFenomeno/AutomationView/SectionProtocolos/SkeletonAutomation";
import { Suspense } from "react";

export default async function Automatization() {
  return (
    <Suspense fallback={<SkeletonAutomation />}>
      <AutomationView />
    </Suspense>
  );
}
