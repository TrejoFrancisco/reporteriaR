import { FiltersSection } from "@/src/Survey/FiltersSection";
import { HeaderSurvey } from "@/src/Survey/HeaderSurvey";
import { NavbarSurvey } from "@/src/Survey/NavBar";

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col overflow-auto p-5 gap-4">
      <HeaderSurvey />
      <NavbarSurvey />
      <FiltersSection />
      {children}
    </div>
  );
}
