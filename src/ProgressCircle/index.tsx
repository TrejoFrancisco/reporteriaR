import React from "react";
import CircularProgress, {
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import { CircularProgressProps } from "./types";
import { Box, Text } from "../styles";

export const ProgressCircle = ({
  color,
  progress,
  text,
  title,
  size,
  backgroundcolor
}: CircularProgressProps) => {
  return (
    <Box
      position="relative"
      width="auto"
      height="auto"
      flexDirection="column"
      gap="8px"
    >
      {title && (
        <Text fontWeight="600" fontSize="0.75rem">
          {title}
        </Text>
      )}
      <CircularProgress
        value={progress}
        variant="determinate"
        size={size ?? 40}
        sx={{
          color: color,
          boxShadow: `inset 0 0 0 5.5px ${backgroundcolor}`,
          borderRadius: "50%",
          [`& .${circularProgressClasses.circle}`]: {
            strokeLinecap: "round",
          },
        }}
      />
      {text && (
        <Text position="absolute" fontWeight="600" top="50%" fontSize="1.25rem">
          {text}
        </Text>
      )}
    </Box>
  );
};
