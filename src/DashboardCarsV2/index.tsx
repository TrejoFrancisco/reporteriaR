import React from "react";
import Image from "next/image";
import logoCfe from "@/src/images/logoCFE.png";
import { ProgressCircleLarge } from "../ProgressCircle/Large";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Gauge from "@/src/Gauge";
import LinearProgress from "@mui/material/LinearProgress";
import clsx from "clsx";
import { ProgressCircleMedium } from "../ProgressCircle/Medium";
import { on } from "events";

export const DashboardCars = async () => {
  const colorVerde = "green-500";

  const data = {
    fecha: "masrtes 08 de cotubre, 2024 14:10:17",
    dataIlla: [
      {
        id: 1,
        title: "ILLA TOTAL",
        porcentaje: 83.43,
        llamadas: [
          { id: 1, title: "Total de llamadas", value: 98331 },
          { id: 2, title: "Atendidas en ACD", value: 24844 },
          { id: 3, title: "Atendidas en IVR", value: 57189 },
        ],
      },

      {
        id: 2,
        title: "ILLA IVR",
        porcentaje: 79.92,
        llamadas: [
          { id: 1, title: "LLamadas en IVR", value: 34992 },
          { id: 2, title: "Atendidas en IVR", value: 25112 },
          { id: 3, title: "Abandonadas en IVR", value: 6312 },
        ],
      },

      {
        id: 3,
        title: "ILLA ACD",
        porcentaje: 85.04,
        llamadas: [
          { id: 1, title: "Transferidas a ACD", value: 34992 },
          { id: 2, title: "Atendidas ACD", value: 39146 },
          { id: 3, title: "Abandonadas ACD", value: 8068 },
        ],
      },
    ],

    protocolo: "NORMAL",
    encuestas: 58054,
    estadosPorHora: [
      {
        id: 1,
        estado: "MEX",
        value: 1623,
      },
      {
        id: 2,
        estado: "JAL",
        value: 596,
      },
      {
        id: 3,
        estado: "NL",
        value: 494,
      },
      {
        id: 2,
        estado: "YUC",
        value: 337,
      },
      {
        id: 2,
        estado: "VER",
        value: 334,
      },
    ],
    nivelServicio: 17.5,
    llamdaEnCola: 341,
    llamadasNull: 1232,
    tiempoMaximo: "03:55",
    duracionLlamadas: "04:11",
    agentes: {
      porcentaje: 79.92,
      info: [
        {
          id: 1,
          title: "Total de agentes conectados",
          value: 341,
          porcentaje: 100,
        },
        { id: 2, title: "Agentes en llamada", value: 383, porcentaje: 80 },
        { id: 3, title: "Agentes disponibles", value: 0, porcentahe: 0 },
        { id: 3, title: "Agentes disponibles", value: 0, porcentahe: 0 },
        { id: 3, title: "Agentes disponibles", value: 0, porcentahe: 0 },
        { id: 4, title: "Llamadas en Hold", value: 0, porcentahe: 0 },
      ],
    },
    flujosActivos: [
      { id: 1, title: "Flujos alternos", on: true },
      { id: 2, title: "Ejecutivo directo", on: false },
      { id: 3, title: "Fenómeto Natural", on: false },
      { id: 4, title: "Q01 Directo", on: false },
      { id: 5, title: "Seguimientos solicitudes directo", on: true },
      { id: 6, title: "Automatización 1", on: false },
      { id: 1, title: "Automatización 2", on: false },
    ],
    llamadasPorSkills: [
      {
        id: 1,
        Title: "Seguimiento Solicitud",
        value: "15470",
        porcentaje: 100,
      },
      {
        id: 2,
        Title: "Afectación al suministro",
        value: "14417",
        porcentaje: 93.19,
      },
      {
        id: 3,
        Title: "Afectación Sin Luz total",
        value: "9497",
        porcentaje: 61.39,
      },
      {
        id: 8,
        Title: "Riesgos peligros",
        value: "8092",
        porcentaje: 52.31,
      },
      {
        id: 4,
        Title: "Saldos y pagos",
        value: "5134",
        porcentaje: 33.19,
      },
      {
        id: 9,
        Title: "Solicitud Serv Gral",
        value: "4362",
        porcentaje: 28.2,
      },
      {
        id: 10,
        Title: "Afectación intermitente",
        value: "2980",
        porcentaje: 19.26,
      },
      {
        id: 12,
        Title: "Sin información WS",
        value: "167",
        porcentaje: 1.08,
      },
      {
        id: 5,
        Title: "Ejecutivo directo",
        value: "0",
        porcentaje: 0,
      },
      {
        id: 6,
        Title: "Contrataciones",
        value: "0",
        porcentaje: 0,
      },
      {
        id: 7,
        Title: "Hotline",
        value: "0",
        porcentaje: 0,
      },
      {
        id: 11,
        Title: "Contingencia",
        value: null,
        porcentaje: 0,
      },
      {
        id: 13,
        Title: "Sin info skill",
        value: "0",
        porcentaje: 0,
      },
      {
        id: 14,
        Title: "Clientes Distinguidos",
        value: "0",
        porcentaje: 0,
      },
    ],
  };
  
  return (
    <div className="grid z-10 bg-gray-100 w-full h-full absolute left-0 top-0 p-6 gap-4 overflow-auto md:grid-cols-2 md:grid-rows-[112px_388px_276px_184px_556px_395px_384px] xl:grid-cols-11 xl:grid-rows-[80px_204px_140px_auto]">
      <div className="flex bg-white p-4 mb-4 justify-between items-center shadow-md w-full flex-col h-40 rounded-lg md:flex-row flex-wrap md:h-28 md:col-span-2 xl:col-span-11 xl:h-20">
        <Image src={logoCfe} alt="logo-cfe" height={48} />
        <h1 className="text-3xl font-bold text-fruit-salad-700">
          Operación CARS
        </h1>
        <p className="text-fruit-salad-600 w-full text-center xl:w-auto">
          martes 08 de octubre, 2024 14:10:17
        </p>
      </div>
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:flex-row xl:flex-wrap xl:col-span-3">
        <h2 className="text-[#067538] text-2xl font-bold mb-11 w-full xl:mb-4">
          ILLA Total
        </h2>
        <ProgressCircleLarge
          width="115px"
          // key={agente.id}
          color="#00bf50"
          progress={83.43}
          backgroundcolor="#e6e6e6"
          fontSize="2.25rem"
          // width="160px"
          // progress={agente.porcentaje}
          size={180}
          // title={agente.tiulo}
          text={"83.43%"}
          // {...colorAgentes(agente.id)}
        />

        <div className="space-y-2 w-3/4 mt-4 xl:w-3/5">
          <div className="flex justify-between items-center">
            <span className="">Total de llamadas</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              98,331
            </span>
          </div>
          <div className="flex justify-between items-center  ">
            <span className="">Atendidas en ACD</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              24,844
            </span>
          </div>
          <div className="flex justify-between items-center ">
            <span className="">Atendidas en IVR</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              57,189
            </span>
          </div>
        </div>
      </div>
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg items-center flex flex-col justify-between xl:flex-row xl:flex-wrap xl:col-span-3">
        <h2 className="text-[#067538] text-2xl font-bold mb-11 w-full xl:mb-4">
          ILLA IVR
        </h2>
        <ProgressCircleLarge
          // key={agente.id}
          color="#00bf50"
          progress={79.92}
          backgroundcolor="#e6e6e6"
          fontSize="2.25rem"
          width="115px"
          // width="160px"
          // progress={agente.porcentaje}
          size={180}
          // title={agente.tiulo}
          text={"79.92%"}
          // {...colorAgentes(agente.id)}
        />

        <div className="space-y-2 w-3/4 mt-4 xl:w-3/5">
          <div className="flex justify-between items-center">
            <span className="">LLamadas en IVR</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              34,992
            </span>
          </div>
          <div className="flex justify-between items-center  ">
            <span className="">Atendidas en IVR</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              25,112
            </span>
          </div>

          <div className="flex justify-between items-center ">
            <span className="">Abandonadas en IVR</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              6,312
            </span>
          </div>
        </div>
      </div>
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex items-center flex-col justify-between md:col-span-2 md:flex-row md:flex-wrap xl:col-span-3 md:justify-around">
        <h2 className="text-[#067538] text-2xl font-bold mb-11 w-full xl:mb-4">
          ILLA ACD
        </h2>
        <ProgressCircleLarge
          // key={agente.id}
          color="#dc2626"
          progress={85.04}
          backgroundcolor="#e6e6e6"
          fontSize="2.25rem"
          width="115px"
          // progress={agente.porcentaje}
          // title={agente.tiulo}
          text={"85.04%"}
          // {...colorAgentes(agente.id)}
        />

        <div className="space-y-2 mt-4 w-3/4 md:w-2/4 xl:w-3/5">
          <div className="flex justify-between items-center">
            <span className="">Transferidas a ACD</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              34,992
            </span>
          </div>
          <div className="flex justify-between items-center  ">
            <span className="">Atendidas ACD</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              39,146
            </span>
          </div>

          <div className="flex justify-between items-center ">
            <span className="">Abandonadas ACD</span>
            <span className="text-xl font-bold text-fruit-salad-600">
              8,068
            </span>
          </div>
        </div>
      </div>

      <div
        className={clsx(
          "w-full h-full  p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-2",
          `bg-yellow-500`
        )}
      >
        <h2 className="text-gray-100 text-2xl font-bold">Protocolo Activo</h2>
        <span className="text-2xl font-bold text-center text-white flex justify-center my-4 items-center gap-2">
          <CheckCircleOutlineIcon /> Normal
        </span>
      </div>

      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:row-start-3 xl:col-span-3 xl:col-start-7">
        <h2 className=" text-2xl font-bold">Encuestas</h2>
        <div className="flex justify-between items-center mt-10">
          <span className="">Total de llamadas</span>
          <span className="text-xl font-bold text-fruit-salad-600">58,054</span>
        </div>
      </div>

      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between md:order-1 xl:row-start-4 xl:col-start-1 xl:col-span-2 xl:row-span-2">
        <h2 className=" text-2xl font-bold">Estados por hora</h2>
        <div className="flex justify-between items-center mt-10">
          <span className="text-lg">MEX</span>
          <span className="text-xl font-bold text-fruit-salad-600">1623</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-lg">JAL</span>
          <span className="text-xl font-bold text-fruit-salad-600">596</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-lg">NL</span>
          <span className="text-xl font-bold text-fruit-salad-600">494</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-lg">YUC</span>
          <span className="text-xl font-bold text-fruit-salad-600">337</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-lg">VER</span>
          <span className="text-xl font-bold text-fruit-salad-600">334</span>
        </div>
      </div>

      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3 border border-red-500 shadow-red-500">
        <h2 className="text-red-500 text-2xl font-bold mb-7 text-start w-full">
          Métricas de LLamada
        </h2>
        <Gauge value={17.5} />

        <div className="space-y-2 mt-4">
          <div className="flex justify-between items-center">
            <span className="">LLamadas en cola</span>
            <span className="text-lg font-bold text-fruit-salad-600">341</span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="text-red-500">
              Tiempo maximo de llamadas en cola
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 text-red-600">
              03:55
            </span>
          </div>

          <div className="flex justify-between items-center gap-4">
            <span className="">Duracion de llamdas (Promedio)</span>
            <span className="text-lg font-bold text-fruit-salad-600">
              04:11
            </span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="">Llamadas null</span>
            <span className="text-lg font-bold text-fruit-salad-600">
              12,323
            </span>
          </div>
        </div>
      </div>

      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3">
        <h2 className="text-[#067538] text-2xl font-bold mb-11 text-start w-full">
          Agentes
        </h2>

        <ProgressCircleMedium
          // key={agente.id}
          title="Disponibilidad"
          color="#00bf50"
          progress={85.4}
          backgroundcolor="#e6e6e6"
          fontSize="1.5rem"
          // width="160px"
          // progress={agente.porcentaje}
          size={104}
          // title={agente.tiulo}
          text={"79.92%"}
          // {...colorAgentes(agente.id)}
        />
        <div className="space-y-2 mt-4 w-full">
          <div className="flex justify-between items-center flex-wrap relative md:row-span-2">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              Total de agentes conectados
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              341
            </span>
            <LinearProgress
              value={100}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap relative">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              Agentes en llamada
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              383
            </span>
            <LinearProgress
              value={80}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap relative">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              Agentes disponibles
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              0
            </span>
            <LinearProgress
              value={0}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap relative">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              Agentes no disponibles
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              97
            </span>
            <LinearProgress
              value={10}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap relative">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              Agentes Out/RRSS
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              1
            </span>
            <LinearProgress
              value={1}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap relative">
            <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-10/12 top-auto absolute z-10 left-0 pl-3">
              LLamadas en Hold 0
            </span>
            <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
              0
            </span>
            <LinearProgress
              value={0}
              variant="determinate"
              sx={{
                borderRadius: "16px",
                height: 32,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>
        </div>
      </div>

      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-3 xl:row-span-2 xl:justify-start">
        <h2 className=" text-2xl font-bold">Flujos activos</h2>
        <div className="flex items-center mt-12 gap-3 flex-wrap">
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-500": false,
              "bg-[#00bf50] text-[#FFF]": true,
            })}
          >
            Flujos alternos
          </span>
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": true,
              "bg-[#00bf50] text-[#FFF]": false,
            })}
          >
            Ejecutivo Directo
          </span>
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": true,
              "bg-[#00bf50] text-[#FFF]": false,
            })}
          >
            Fenómeno natural
          </span>
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": true,
              "bg-[#00bf50] text-[#FFF]": false,
            })}
          >
            Q01 Directo
          </span>
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": false,
              "bg-[#00bf50] text-[#FFF]": true,
            })}
          >
            Seguimiento solicitudes directo
          </span>
          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": true,
              "bg-[#00bf50] text-[#FFF]": false,
            })}
          >
            Automatización 1
          </span>

          <span
            className={clsx("py-2 px-5 rounded-3xl font-semibold", {
              "bg-gray-300": true,
              "bg-[#00bf50] text-[#FFF]": false,
            })}
          >
            Automatización 2
          </span>
        </div>
      </div>
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center md:row-span-2 xl:row-start-2 xl:col-start-10 xl:col-span-2 xl:row-span-4">
        <h2 className="text-[#067538] text-2xl font-bold text-start w-full">
          Llamadas por skill
        </h2>
        <div className="space-y-2 mt-4 w-full">
          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Ejecutivo directo
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              12,791
            </span>
            <LinearProgress
              value={100}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>
          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Seguimiento Solicitud
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              10,961
            </span>
            <LinearProgress
              value={90}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Afectación al suministro
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              6,660
            </span>
            <LinearProgress
              value={60}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Afectación Sin Luz total
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              6,277
            </span>
            <LinearProgress
              value={40}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Saldos y pagos
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              4,199
            </span>
            <LinearProgress
              value={30}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>
          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Contrataciones
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              2,865
            </span>
            <LinearProgress
              value={25}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Riesgos peligros
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              2,550
            </span>
            <LinearProgress
              value={22}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Hotline
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              2,045
            </span>
            <LinearProgress
              value={18}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Solicitud Serv Gral
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              1,969
            </span>
            <LinearProgress
              value={15}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Afectación intermitente
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">
              1,420
            </span>
            <LinearProgress
              value={12}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Sin información WSe
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">134</span>
            <LinearProgress
              value={8}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Contingencia
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">0</span>
            <LinearProgress
              value={0}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Sin info skill
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">0</span>
            <LinearProgress
              value={0}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>

          <div className="flex justify-between items-center flex-wrap">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
              Clientes Distinguidos
            </span>
            <span className="text-lg font-bold text-fruit-salad-600">0</span>
            <LinearProgress
              value={0}
              variant="determinate"
              sx={{
                borderRadius: "4px",
                height: 10,
                width: "100%",
                backgroundColor: "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: "4px",
                  backgroundColor: "#00bf50",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
