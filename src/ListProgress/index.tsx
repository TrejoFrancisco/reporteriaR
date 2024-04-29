"use client";

import { Box, Container, ProgressBar, Text } from "../styles";

export const ListProgress = () => {
  const data = [
    { id: 1, Title: "Seguimiento Solicitud", value: 3248, percent: 100 },
    { id: 2, Title: "Afectación al suministro", value: 3169, percent: 95 },
    { id: 3, Title: "Afectación Sin Luz total", value: 2034, percent: 90 },
    { id: 4, Title: "Saldos y pagos", value: 1543, percent: 49 },
    { id: 5, Title: "Ejectutivo directo", value: 1262, percent: 45 },
    { id: 6, Title: "Contrataciones", value: 1219, percent: 39 },
    { id: 7, Title: "Hotline", value: 1092, percent: 30 },
    { id: 8, Title: "Riesgos peligros", value: 980, percent: 28 },
    { id: 9, Title: "Solicitud Serv Gral", value: 722, percent: 25 },
    { id: 10, Title: "Afectación intermitente", value: 596, percent: 15 },
    { id: 11, Title: "Contigencia", value: 108, percent: 3 },
    { id: 12, Title: "Sin información WS", value: 26, percent: 2 },
    { id: 13, Title: "Sin info skill", value: 0, percent: 0 },
    { id: 14, Title: "Clientes Distinguidos", value: 0, percent: 0 },
  ];
  return (
    <Container
      padding="1.5rem"
      border="1px solid rgb(231, 232, 232)"
      flexDirection="column"
      radius="6px"
      gap="1rem"
      maxwidth="350px"
    >
      <Text fontWeight="300" fontSize="1.25rem" textAlign="start" width="100%">
        Llamadas por skill
      </Text>
      <Container height="auto" flexDirection="column" gap="0.5rem">
        {data.map((report) => (
          <Box
            height="20px"
            display="grid"
            columns="80% 20%"
            justifyitems="space-between"
            position="relative"
            key={report.id}
          >
            <ProgressBar variant="determinate" value={report.percent} />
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
            <Text textAlign="end" fontSize="0.875rem">
              {report.value}
            </Text>
          </Box>
        ))}
      </Container>
    </Container>
  );
};
