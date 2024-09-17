
import { DashboardList } from "@/src/DashboardsList";
import { Session } from "next-auth";


export default async function Dasboards() {
 
  return (
    <>
      <DashboardList/>
    </>
  );
}
