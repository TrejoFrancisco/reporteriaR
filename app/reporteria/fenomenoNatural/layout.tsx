import { HeaderFenomeno } from "@/src/DashboardFenomeno/Header";
import { NavSection } from "@/src/DashboardFenomeno/NavSection";

export default function HomeFenomeno({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full h-full overflow-auto p-5">
      <HeaderFenomeno />
      <NavSection />
      {children}
    </div>
  );
}
