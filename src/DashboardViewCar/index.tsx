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

    try {
      const response = await getDataDashboard(
        session?.user.access_token as string
      );
      if (response) {
        setDataDashboard(response);
      }
    } catch (error) {
      console.error("Error al obtener datos del dashboard:", error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      if (!isCancelled) {
        await getAllInfoDashboard();
        setTimeout(fetchData, 10000); // Espera 10 segundos luego de que termine la petición
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="bg-slate-50 w-screen h-screen grid absolute z-10 left-0 top-0 p-3 md:grid-cols-2 lg:grid-cols-8 content-start gap-4 grid-rows-[auto_auto_1fr]">
      <div className="flex w-full justify-center flex-wrap gap-3 md:col-span-2 lg:justify-between lg:col-span-8">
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
        <h2 className="font-semibold w-full bg-white text-3xl text-green-600 flex items-center justify-center h-14 px-4 rounded-md max-w-lg border-b-4 border-b-green-600 shadow-md shadow-green-200">
          Operación CARS
        </h2>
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
        if (ivr.id !== 4) {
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

      {dataDashboard?.infoLLamadas && (
        <>
          <GeneralIndicatorSection
            id={dataDashboard?.infoLLamadas[0].id}
            text={dataDashboard?.infoLLamadas[0].title}
            value={dataDashboard?.infoLLamadas[0].valor}
          />

          <GeneralIndicatorSection
            id={dataDashboard?.infoLLamadas[1].id}
            text="Máximo en cola"
            value={dataDashboard?.infoLLamadas[1].valor}
          />
        </>
      )}

      <div
        className={clsx(
          "min-h-80 shadow-md rounded-3xl flex justify-center flex-col md:col-span-2 lg:col-span-8",
          {
            "bg-green-600": dataDashboard?.protocolo === "NORMAL",
            "bg-yellow-500": dataDashboard?.protocolo === "CONTINUIDAD",
            "bg-red-600": dataDashboard?.protocolo === "CONTINGENCIA",
          }
        )}
      >
        <div className="text-center w-full rounded-2xl text-white font-semibold text-9xl flex items-center justify-center whitespace-normal overflow-hidden">
          PROTOCOLO {dataDashboard?.protocolo}
        </div>
      </div>
    </div>
  );
}
