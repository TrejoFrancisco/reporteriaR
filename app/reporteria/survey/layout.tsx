import { HeaderSurvey } from "@/src/Survey/HeaderSurvey";

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col overflow-auto p-5 gap-4">
      <HeaderSurvey />

      {children}
    </div>
  );
}
