"use client";

import React from "react";
import CircularProgress, {
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import { CircularProgressProps } from "../types";
import { Box, Text } from "../../styles";

export const ProgressCircleLarge = ({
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
  maxwidth,
  classname,
}: CircularProgressProps) => {
  return (
    <Box
      position="relative"
      width={width}
      height="130px"
      flexDirection="column"
      gap="8px"
      maxwidth={maxwidth}
      className={classname}
      display="flex"
      justify="center"
      alignitems="center"
    >
      {title && (
        <Text fontWeight="600" fontSize={titleFontSize ?? "0.75rem"}>
          {title}
        </Text>
      )}
      <CircularProgress
        value={progress}
        variant="determinate"
        size={112}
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
          color={color}
          position="absolute"
          fontWeight="400"
          top={textDistance ?? "36%"}
          fontSize={"1.6rem"}
        >
          {text}
        </Text>
      )}
    </Box>
  );
};
