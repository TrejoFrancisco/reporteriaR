import React from "react";
import InsertChartIcon from "@mui/icons-material/InsertChart";

export const HeaderFenomeno = () => {
  return (
    <div
      className="flex items-center flex-col gap-4 w-full content-center md:flex-row"
      //   height="auto"
      //   justify="center"
      //   flexwrap="wrap"
      //   gap="1rem"
      //   display="grid"
      //  columnsBp2="70px 50% 40%"
      //   padding="1.5rem 1rem"
      //   justifyitems="center"
      //   justifyitemsBp2="start"
    >
      <InsertChartIcon
        sx={{
          backgroundColor: "rgb(91, 160, 195, 0.2)",
          padding: 1,
          width: 70,
          height: 70,
          borderRadius: "6px",
          color: "rgb(91, 160, 195)",
        }}
      />
      <div
        className="flex flex-col gap-2 items-center "
        // width="auto"
        // height="auto"
        // gap="0.5rem"
        // flexDirection="column"
        // alignitems="center"
        // widthBp2="100%"
        // alignitemsBp2="start"
      >
        <span
          className="block text-2xl font-semibold text-start"
          //   fontSize="1.5rem"
          //   maxwidth="500px"
          //   fontWeight="600"
        >
          Fenómeno natural
        </span>

        <span
          className="block text-start text-gray-500"
          //   fontSize="1rem"
          //   textAlign="start"
          //   color="rgb(114, 117, 120)"
        >
          Se muestran la automitzación
        </span>
      </div>
    </div>
  );
};
