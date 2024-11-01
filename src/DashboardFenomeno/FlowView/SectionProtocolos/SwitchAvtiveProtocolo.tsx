"use client"

import { SwitchGeneral } from "@/src/styles";
import React from "react";

export const SwitchAvtiveProtocolo = ({ status, name }: { status: number, name: string}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.checked);
  };
  return <SwitchGeneral checked={status === 1} onChange={handleChange} name={name}/>;
};
