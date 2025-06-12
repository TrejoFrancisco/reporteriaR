"use client";

import React from "react";
import CircularProgress, {
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import { CircularProgressProps } from "../types";
import { Box, Text } from "../../styles";

export const ProgressCircleMedium = ({
  color,
  progress,
  text,
  title,
  size,
  backgroundcolor,
  fontSize,
  titleFontSize,
  textDistance,
  width,
}: CircularProgressProps) => {
  return (
    <Box
      position="relative"
      width={width}
      height="auto"
      flexDirection="column"
      gap="8px"
      display="flex"
      justify="center"
      alignitems="center"
    >
      {title && <Text fontSize={titleFontSize ?? "1rem"}>{title}</Text>}
      <CircularProgress
        value={progress}
        variant="determinate"
        size={size ?? 40}
        sx={{
          color: color,
          boxShadow: `inset 0 0 0 9px ${backgroundcolor}`,
          borderRadius: "50%",
          [`& .${circularProgressClasses.circle}`]: {
            strokeLinecap: "round",
          },
        }}
      />
      {text && (
        <Text
          color="#00bf50"
          position="absolute"
          fontWeight="400"
          top={textDistance ?? "49%"}
          fontSize={fontSize ?? "1rem"}
        >
          {text}
        </Text>
      )}
    </Box>
  );
};
