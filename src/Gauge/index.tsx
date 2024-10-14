"use client"

import React from "react";
import ReactECharts from "echarts-for-react";
import { GaugeProps } from "./interfaces";

const Gauge = ({ value }: GaugeProps) => {
  const colorGauge = () => {
    return value < 80 ? "#676767" : "rgb(0, 154, 68)";
  };
  const option = {
    series: [
      {
        type: "gauge",
        color: colorGauge(),
        progress: {
          show: true,
          width: 6,
        },
        axisLine: {
          lineStyle: {
            width: 6,
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          length: 6,
          distance: 3,
          lineStyle: {
            width: 1,
            color: "#999",
          },
        },
        axisLabel: {
          distance: 12,
          color: "#999",
          fontSize: 8,
        },
        pointer: {
          width: 3,
          itemStyle: {
            color: "#999",
          },
        },
        anchor: {
          show: true,
          showAbove: true,
          size: 10,
          itemStyle: {
            borderWidth: 2,
            borderColor: "#999",
          },
        },
        title: {
          show: true,
          offsetCenter: [0, "-120%"],
          fontWeight: 600,
        },
        detail: {
          valueAnimation: true,
          fontSize: 24,
          offsetCenter: [0, "110%"],
          formatter: `${value} %`,
        },
        data: [
          {
            value: value,
            name: "Nivel de servicio",
          },
        ],
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 176, width: 176 }} />;
};

export default Gauge;
