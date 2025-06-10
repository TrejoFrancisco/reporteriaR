// import { AutomationView } from "@/src/DashboardFenomeno/AutomationView/AutomationView";
import { SkeletonAutomation } from "@/src/DashboardFenomeno/AutomationView/SectionProtocolos/SkeletonAutomation";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const DynamicHeader = dynamic(
  () => import("@/src/DashboardFenomeno/AutomationView/AutomationView"),
  {
    loading: () => <SkeletonAutomation />,
  }
);
export default async function Automatization() {
  return <DynamicHeader />;
}
