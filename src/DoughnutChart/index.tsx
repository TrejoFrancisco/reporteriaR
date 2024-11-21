"use client";

import ReactECharts from "echarts-for-react";

const DoughnutChart = () => {
  const option = {
    title: {
      text: "Encuestas por skill",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      top: "10%",
      left: "center",
    },

    grid: {
      top: "40%",
      containLabel: true,
    },
    // toolbox: {
    //   show: true,
    //   feature: {
    //     mark: { show: true },
    //     dataView: { show: true, readOnly: false },
    //     restore: { show: true },
    //     saveAsImage: { show: true },
    //   },
    // },
    series: [
      {
        name: "Llamadas",
        type: "pie",
        top: "20%",
        radius: ["40%", "65%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: true,
          formatter: "{c}",
        },
        // emphasis: {
        //   label: {
        //     show: true,
        //     fontSize: 18,
        //     fontWeight: "bold",
        //   },
        // },
        labelLine: {
          show: true,
        },
        data: [
          { value: 1048, name: "BCA" },
          { value: 735, name: "NAC" },
          { value: 580, name: "NOE" },
          { value: 484, name: "NTE" },
          { value: 300, name: "GNT" },
          { value: 800, name: "COC" },
          { value: 245, name: "GEN" },
          { value: 650, name: "TIC" },
        ].sort((a, b) => b.value - a.value),
      },
    ],
  };
  return <ReactECharts option={option} style={{ height: 480 }} />;
};

export default DoughnutChart;
