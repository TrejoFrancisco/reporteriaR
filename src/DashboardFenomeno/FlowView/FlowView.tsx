import { SectionProtocolos } from "./SectionProtocolos";
import { SectionAlternatingFlow } from "./SectionAlternatingFlow";
import { SectionActiveQ01 } from "./SectionActiveQ01";
import { SectionActiveExecutive } from "./SectionActiveExecutive";
import { SectionRequestTracking } from "./SectionRequestTracking";
import { Suspense } from "react";
import { SkeletonProtocolos } from "./Skeleton/SkeletonProtocolos";

export const FlowView = async () => {
  return (
    <div className="w-full flex flex-col gap-x-10">
      <Suspense fallback={<SkeletonProtocolos />}>
        <SectionProtocolos />
      </Suspense>
      <SectionAlternatingFlow />
      <SectionActiveQ01 />
      <SectionActiveExecutive />
      <SectionRequestTracking />
    </div>
  );
};
