"use client";

import { LlamadasPorSkills } from "../DashboardCars/interfaces";
import { Box, Container, ProgressBar, Text } from "../styles";
import { formatNumberWithCommas } from "../utils/formatNumber";

export const ListProgress = ({ data }: { data?: LlamadasPorSkills[] }) => {
  return (
    <div className="flex justify-center items-center w-full p-4 border border-gray-200 flex-col rounded-md gap-4 bg-white xl:col-span-2">
      <Text fontWeight="300" textAlign="start" width="100%">
        Llamadas por skill
      </Text>
      <Container height="auto" flexDirection="column" gap="0.5rem">
        {data?.map((report) => (
          <Box
            height="16px"
            display="grid"
            columns="100%"
            justifyitems="space-between"
            position="relative"
            key={report.id}
          >
            <ProgressBar
              variant="determinate"
              value={Number(report.porcentaje)}
            />
            <Text
              textAlign="start"
              position="absolute"
              fontSize="0.75rem"
              width="80%"
              wspace="nowrap"
              overflow="hidden"
              textoverflow="ellipsis"
              padding="0 0 0 0.5rem"
              fontWeight="600"
            >
              {report.Title}
            </Text>
            <Text
              textAlign="end"
              fontSize="0.75rem"
              position="absolute"
              right="8px"
            >
              {formatNumberWithCommas(report.value ?? 0)}
            </Text>
          </Box>
        ))}
      </Container>
    </div>
  );
};
