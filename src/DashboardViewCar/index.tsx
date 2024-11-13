"use client";

import Image from "next/image";
import clsx from "clsx";
import { useSession } from "next-auth/react";
import { Text } from "@/src/styles";
import { useEffect, useState } from "react";
import logoCfe from "@/src/images/logoCFE.png";
import { IVRData } from "../DashboardCars/interfaces";
import { getDataDashboard } from "../services/api/dashboards";
import { GeneralIndicatorSection } from "../DashboardCars/GeneralIndicatorSection";

export default function DashboardViewCars() {
  const { data: session } = useSession();
  const [dataDashboard, setDataDashboard] = useState<IVRData | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const getAllInfoDashboard = async () => {
    if (isFetching) return;

    setIsFetching(true);
    const response = await getDataDashboard(
      session?.user.access_token as string
    );

    if (response) {
      setDataDashboard(response);
      return;
    }

    setIsFetching(false);
  };

  useEffect(() => {
    if (session?.user.access_token) {
      getAllInfoDashboard();
      const interval = setInterval(getAllInfoDashboard, 10000);
      return () => clearInterval(interval);
    }
  }, [session?.user.access_token]);

  return (
    <div className="bg-slate-50  w-screen h-screen grid absolute z-10 left-0 top-0 p-3 md:grid-cols-2 lg:grid-cols-12 content-start gap-3">
      <div className="flex w-full justify-center flex-wrap gap-3 md:col-span-2 lg:justify-between lg:col-span-12">
        <Image
          src={logoCfe}
          alt="logo-cfe"
          style={{
            margin: "8px 0 0 0",
            width: "100%",
            height: "auto",
            maxWidth: "232px",
          }}
        />
        <Text
          fontWeight="600"
          width="100%"
          backgroundcolor="#fff"
          fontSize="2rem"
          color="#009A44"
          wspace="normal"
          aligntems="center"
          display="flex"
          justify="center"
          textAlign="center"
          height="52px"
          padding="0 1rem"
          borderradius="6px"
          maxwidth="500px"
          borderbottom="5px solid #009A44"
          boxshadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
        >
          Operación CARS
        </Text>
        <Text
          fontSize="1.25rem"
          color="#5B5B5E"
          wspace="normal"
          aligntems="center"
          display="flex"
          textAlign="center"
          height="52px"
          padding="0 1rem"
          borderradius="6px"
        >
          {dataDashboard?.fecha}
        </Text>
      </div>

      {dataDashboard?.dataIVR.map((ivr) => {
        if (ivr.id !== 5) {
          return <GeneralIndicatorSection key={ivr.id} {...ivr} />;
        }
      })}

      {dataDashboard?.illaACD && (
        <GeneralIndicatorSection
          id={dataDashboard?.illaACD}
          text="ILLA ACD"
          value={`${dataDashboard?.illaACD}%`}
        />
      )}
      <div className="h-full bg-white shadow-md rounded-3xl flex justify-center p-4 flex-wrap items-center md:col-span-2 lg:col-span-12">
        <h3 className="font-semibold mb-5 text-lg">Protocolo</h3>
        <div
          className={clsx(
            "text-center w-full py-44 rounded-2xl text-white font-semibold text-2xl h-auto",
            {
              "bg-green-600": dataDashboard?.protocolo === "NORMAL",
              "bg-yellow-500": dataDashboard?.protocolo === "CONTINUIDAD",
              "bg-red-600": dataDashboard?.protocolo === "CONTINGENCIA",
            }
          )}
        >
          {dataDashboard?.protocolo}
        </div>
      </div>
    </div>
    // <div className="absolute left-0 top-0 h-screen w-screen z-10 grid grid-cols-1 content-start overflow-auto gap-3  bg-slate-50  ">

    // </div>
  );
}
