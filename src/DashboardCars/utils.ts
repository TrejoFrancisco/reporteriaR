export const colorAgentes = (id: number) => {
  const colorIndictor: {
    [key: number]: { color: string; backgroundcolor: string };
  } = {
    1: {
      color: "rgb(12, 116, 228)",
      backgroundcolor: "rgba(12, 116, 228, 0.2)",
    },
    2: { color: "rgb(0, 154, 68)", backgroundcolor: "rgba(0, 154, 67, 0.2)" },
    3: {
      color: "rgb(241, 57, 59)",
      backgroundcolor: "rgba(241, 57, 60, 0.2)",
    },
    4: {
      color: "rgb(142, 58, 128)",
      backgroundcolor: "rgba(142, 58, 128, 0.2)",
    },
    5: {
      color: "rgb(0, 178, 169)",
      backgroundcolor: "rgba(0, 178, 169, 0.2)",
    },
  };
  return colorIndictor[id];
};

export const backgroundACD = (id: number) => {
  const background: {
    [key: number]: { backgroundcolor: string };
  } = {
    1: { backgroundcolor: "rgb(0, 154, 68)" },
    2: { backgroundcolor: "rgb(241, 57, 59)" },
    3: { backgroundcolor: "rgb(142, 58, 128)" },
  };

  return background[id];
};

export const llamadaColor = (id: number) => {
  const color: {
    [key: number]: string;
  } = {
    1: "rgb(12, 116, 228)",
    2: "rgb(0, 154, 68)",
    3: "rgb(142, 58, 128)",
  };

  return color[id];
};
