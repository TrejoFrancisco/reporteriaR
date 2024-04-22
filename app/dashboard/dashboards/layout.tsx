"use client"

import { useSelectedLayoutSegment } from "next/navigation";
import ModalContent from "./@modal/[dashboardName]/page";

export default function Layout({ children }: { children: React.ReactNode }) {
  const modalSegment = useSelectedLayoutSegment("modal");

  return <>{modalSegment ? <ModalContent /> : children}</>;
}
