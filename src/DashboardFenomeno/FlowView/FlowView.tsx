import { SectionProtocolos } from "./SectionProtocolos";
import { SectionAlternatingFlow } from "./SectionAlternatingFlow";
import { SectionActiveQ01 } from "./SectionActiveQ01";
import { SectionActiveExecutive } from "./SectionActiveExecutive";
import { SectionRequestTracking } from "./SectionRequestTracking";
import { Suspense } from "react";
import { SkeletonProtocolos } from "./Skeleton/SkeletonProtocolos";
import { SkeletonFlow } from "./Skeleton/SkeletonFlow";

export const FlowView = async () => {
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
};
