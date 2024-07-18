"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { Suspense } from "react";
import Loading from "../loading";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  const modalSegment = useSelectedLayoutSegment("modal");

  return (
    <>
      <Suspense fallback={<Loading />}></Suspense>
      {children}
      {modal}
    </>
  );
}
