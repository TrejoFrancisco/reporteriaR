import dynamic from "next/dynamic";
import { Suspense } from "react";
// import { SectionActiveExecutive } from "@/src/DashboardFenomeno/FlowView/SectionActiveExecutive";
// import { SectionActiveQ01 } from "@/src/DashboardFenomeno/FlowView/SectionActiveQ01";
// import { SectionAlternatingFlow } from "@/src/DashboardFenomeno/FlowView/SectionAlternatingFlow";
// import { SectionProtocolos } from "@/src/DashboardFenomeno/FlowView/SectionProtocolos";
// import { SectionRequestTracking } from "@/src/DashboardFenomeno/FlowView/SectionRequestTracking";
import { SkeletonFlow } from "@/src/DashboardFenomeno/FlowView/Skeleton/SkeletonFlow";
import { SkeletonProtocolos } from "@/src/DashboardFenomeno/FlowView/Skeleton/SkeletonProtocolos";

const SectionProtocolos = dynamic(
  () =>
    import("@/src/DashboardFenomeno/FlowView/SectionProtocolos").then(
      (mod) => mod.SectionProtocolos
    ),
  { loading: () => <SkeletonProtocolos /> }
);

const SectionAlternatingFlow = dynamic(
  () =>
    import("@/src/DashboardFenomeno/FlowView/SectionAlternatingFlow").then(
      (mod) => mod.SectionAlternatingFlow
    ),
  { loading: () => <SkeletonFlow /> }
);

const SectionActiveQ01 = dynamic(
  () =>
    import("@/src/DashboardFenomeno/FlowView/SectionActiveQ01").then(
      (mod) => mod.SectionActiveQ01
    ),
  { loading: () => <SkeletonFlow /> }
);
const SectionActiveExecutive = dynamic(
  () =>
    import("@/src/DashboardFenomeno/FlowView/SectionActiveExecutive").then(
      (mod) => mod.SectionActiveExecutive
    ),
  { loading: () => <SkeletonFlow /> }
);

const SectionRequestTracking = dynamic(
  () =>
    import("@/src/DashboardFenomeno/FlowView/SectionRequestTracking").then(
      (mod) => mod.SectionRequestTracking
    ),
  { loading: () => <SkeletonFlow /> }
);
export default function DashboardFenomenoIndex() {
  return (
    <div className="w-full flex flex-col gap-y-5">
      {/* <Suspense fallback={<SkeletonProtocolos />}>
        <SectionProtocolos />
      </Suspense> */}

      {/* <Suspense fallback={<SkeletonFlow />}>
        <SectionAlternatingFlow />
      </Suspense> */}
      {/* <Suspense fallback={<SkeletonFlow />}>
        <SectionActiveQ01 />
      </Suspense> */}
      {/* <Suspense fallback={<SkeletonFlow />}>
        <SectionActiveExecutive />
      </Suspense> */}
      {/* <Suspense fallback={<SkeletonFlow />}>
        <SectionRequestTracking />
      </Suspense> */}

      <SectionProtocolos />
      <SectionAlternatingFlow />
      <SectionActiveQ01 />
      <SectionActiveExecutive />
      <SectionRequestTracking />
    </div>
  );
}
