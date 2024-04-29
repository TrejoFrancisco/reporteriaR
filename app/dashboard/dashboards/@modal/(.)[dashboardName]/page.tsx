"use client";

import {
  Box,
  Container,
  Indicator,
  Text,
  TextPulse,
  backgroundAnimation,
} from "@/src/styles";
import Modal from "@mui/material/Modal";
import { ProgressCircle } from "@/src/ProgressCircle";
import { ListProgress } from "@/src/ListProgress";
import { useState } from "react";
import Gauge from "@/src/Gauge";
import Image from "next/image";
import logoCfe from "@/src/images/logoCFE.png";
import DashboardCars from "@/src/DashboardCars";

export default function DashboardView() {
  return <DashboardCars />;
}
