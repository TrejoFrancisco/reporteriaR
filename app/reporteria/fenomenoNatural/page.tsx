import { FlowView } from "@/src/DashboardFenomeno/FlowView/FlowView";
import { SectionActiveExecutive } from "@/src/DashboardFenomeno/FlowView/SectionActiveExecutive";
import { SectionActiveQ01 } from "@/src/DashboardFenomeno/FlowView/SectionActiveQ01";
import { SectionAlternatingFlow } from "@/src/DashboardFenomeno/FlowView/SectionAlternatingFlow";
import { SectionProtocolos } from "@/src/DashboardFenomeno/FlowView/SectionProtocolos";
import { SectionRequestTracking } from "@/src/DashboardFenomeno/FlowView/SectionRequestTracking";
import { SkeletonFlow } from "@/src/DashboardFenomeno/FlowView/Skeleton/SkeletonFlow";
import { SkeletonProtocolos } from "@/src/DashboardFenomeno/FlowView/Skeleton/SkeletonProtocolos";
import { Suspense } from "react";

export default function DashboardFenomenoIndex() {
  return (
    <div className="w-full flex flex-col gap-y-5">
      <Suspense fallback={<SkeletonProtocolos />}>
        <SectionProtocolos />
      </Suspense>
      <Suspense fallback={<SkeletonFlow />}>
        <SectionAlternatingFlow />
      </Suspense>
      <Suspense fallback={<SkeletonFlow />}>
        <SectionActiveQ01 />
      </Suspense>
      <Suspense fallback={<SkeletonFlow />}>
        <SectionActiveExecutive />
      </Suspense>
      <Suspense fallback={<SkeletonFlow />}>
        <SectionRequestTracking />
      </Suspense>
    </div>
  );
}
