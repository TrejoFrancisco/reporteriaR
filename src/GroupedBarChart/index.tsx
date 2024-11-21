"use client";

import ReactECharts from "echarts-for-react";

const GroupedBarChart = () => {
  const option = {
    title: {
      text: "Encuestas",
      left: "center",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow", // Muestra un sombreado en el eje
      },
    },
    legend: {
      top: "10%",
      left: "center",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "2%",
      top: "30%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["18 Nov", "19 Nov", "20 Nov", "21 Nov", "22 Nov"], // Fechas en el eje X
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "Riesgo",
        type: "bar",
        data: [0, 0, 500, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "Solicitudes",
        type: "bar",
        data: [0, 0, 1000, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "EjecutivoDirecto",
        type: "bar",
        data: [0, 0, 3000, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "Saldos",
        type: "bar",
        data: [0, 0, 2000, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "Fallas",
        type: "bar",
        data: [0, 0, 1500, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "Contratos",
        type: "bar",
        data: [0, 0, 800, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
      {
        name: "Total",
        type: "bar",
        data: [0, 0, 12000, 0, 0],
        itemStyle: {
          borderRadius: 2,
        },
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 360 }} />;
};

export default GroupedBarChart;
