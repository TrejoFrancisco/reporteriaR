"use client";

import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";

const BarRace = () => {
  const data = [10, 180, 480, 18, 25, 32, 58];
  const option = {
    xAxis: {
      max: "dataMax",
    },
    title: {
      text: "Encuestas",
      left: "center",
    },
    grid: [
      {
        top: "20%",
        width: "90%",
        height: "80%",
        left: 10,
        containLabel: true,
      },
    ],
    yAxis: {
      type: "category",
      data: [
        "EjecutivoDirecto",
        "Solicitudes",
        "Fllas",
        "SinLuzTotal",
        "Saldos",
        "Contratos",
        "Riesgos",
        "Intermitencia",
        "SerGeneral",
        "Contingencia car",
        "SinInfo",
        "ClientDist",
        "SinInfoSkill",
      ],
      inverse: true,
      animationDuration: 300,
      animationDurationUpdate: 300,
      max: 10,
    },
    series: [
      {
        realtimeSort: true,
        name: "LLamadas",
        type: "bar",
        data: data,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: "#1B2F6B" },
            { offset: 0.5, color: "#4479b4" },
            { offset: 1, color: "#5BA0C3 " },
          ]),
          shadowColor: "#000",
          borderRadius: 4,
        },
        label: {
          show: true,
          position: "right",
          valueAnimation: true,
        },
      },
    ],
    legend: {
      show: true,
      top: "10%",
    },
    animationDuration: 0,
    animationDurationUpdate: 3000,
    animationEasing: "linear",
    animationEasingUpdate: "linear",
  };
  return <ReactECharts option={option} style={{ height: 480 }} />;
};

export default BarRace;
