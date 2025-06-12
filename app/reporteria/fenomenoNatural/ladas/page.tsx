import { SectionLadas } from "@/src/DashboardFenomeno/FlowView/SectionLadas";

export default async function Ladas({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { currentPage = "1", order = "" } = await searchParams;
  return (
    <SectionLadas currenPage={currentPage as string} order={order as string} />
  );
}
