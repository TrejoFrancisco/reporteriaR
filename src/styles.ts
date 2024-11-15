"use client";

import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import Image from "next/image";
import FormControl from "@mui/material/FormControl";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Pagination from "@mui/material/Pagination";
import Switch from "@mui/material/Switch";
import Checkbox from "@mui/material/Checkbox";

import {
  BoxProps,
  ContainerProps,
  FigureProps,
  TitleProps,
  ImageProps,
  SeparatorSpanProps,
  TextProps,
  FromProps,
  ButtonProps,
  CircleSpanProps,
} from "./interfacesStyles";
import Link from "next/link";

const breakpoints = [320, 480, 768, 976, 1440];

const mq = breakpoints.map((bp) => `@media (min-width: ${bp}px)`);

export const Container = styled.div<ContainerProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  padding: ${(props) => props.padding};
  flex-wrap: ${(props) => props.flexWrap};
  background-color: ${(props) => props.backgroundcolor};
  grid-template-columns: ${(props) => props.columns};
  grid-template-rows: ${(props) => props.gridRows};
  grid-area: ${(props) => props.gridArea};
  position: ${(props) => props.position};
  left: ${(props) => props.left};
  transition: ${(props) => props.transition};
  box-shadow: ${(props) => props.boxShadow};
  overflow: ${(props) => props.overflow};
  gap: ${(props) => props.gap};
  align-content: ${(props) => props.aligncontent};
  grid-auto-rows: ${(props) => props.gridautorows};
  z-index: ${(props) => props.zindex};
  place-items: ${(props) => props.placeitems};
  border-radius: ${(props) => props.radius};
  justify-items: ${(props) => props.justifyitems};
  max-width: ${(props) => props.maxwidth};
  max-height: ${(props) => props.maxheight};
  border: ${(props) => props.border};
  row-gap: ${(props) => props.rowgap};
  overflow-y: ${(props) => props.overflowy};
  top: ${(props) => props.top};
  bottom: ${(props) => props.bottom};

  ${mq[0]} {
    grid-template-columns: ${(props) => props.gridColumnsBp1};
    grid-area: ${(props) => props.gridAreaBp1};
    position: ${(props) => props.positionBp1};
    left: ${(props) => props.leftB1};
    transition: ${(props) => props.transitionBp1};
    justify-content: ${(props) => props.justifyContentBp1};
    display: ${(props) => props.displayBp1};
    height: ${(props) => props.heightBp1};
    width: ${(props) => props.widthBp1};
    svg {
      display: ${(props) => props.svgDisplayBp1};
    }
  }
`;

Container.defaultProps = {
  display: "flex",
  width: "100%",
  height: "100%",
  justify: "center",
  alignitems: "center",
};
export const Box = styled.div<BoxProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.radius};
  position: ${(props) => props.position};
  border: ${(props) => props.border};
  padding: ${(props) => props.padding};
  max-width: ${(props) => props.maxwidth};
  margin-top: ${(props) => props.marginTop};
  margin-bottom: ${(props) => props.marginBottom};
  gap: ${(props) => props.gap};
  grid-template-columns: ${(props) => props.columns};
  box-shadow: ${(props) => props.boxShadow};
  border-top: ${(props) => props.bordertop};
  flex-wrap: ${(props) => props.flexwrap};
  overflow: ${(props) => props.overflow};
  cursor: ${(props) => props.cursor};
  grid-template-columns: ${(props) => props.columns};
  align-self: ${(props) => props.alignself};
  align-content: ${(props) => props.aligncontent};
  aspect-ratio: ${(props) => props.aspectratio};
  color: ${(props) => props.color};
  font-size: ${(props) => props.fontsize};
  font-weight: ${(props) => props.fontWeight};
  animation: ${(props) => props.animation};
  max-height: ${(props) => props.maxHeight};
  justify-items: ${(props) => props.justifyitems};

  ${mq[0]} {
    width: ${(props) => props.widthBp1};
    justify-items: ${(props) => props.justifyitemsBp1};
  }
  ${mq[1]} {
    width: ${(props) => props.widthBp2};
    height: ${(props) => props.heightBp2};
    justify-content: ${(props) => props.justifyContentBp1};
    grid-area: ${(props) => props.gridareaBp2};
    grid-template-columns: ${(props) => props.columnsBp2};
    justify-items: ${(props) => props.justifyitemsBp2};
    align-items: ${(props) => props.alignitemsBp2};

    svg {
      display: ${(props) => props.svgDisplayBp1};
    }
  }

  &:hover {
    color: ${(props) => props.hovercolor};
    background-color: ${(props) => props.hoverbackground};
    border-color: ${(props) => props.hoverbordercolor};
  }
`;
Box.defaultProps = {
  display: "flex",
  justify: "center",
  alignitems: "center",
  width: "100%",
  height: "100%",
};

export const LinkGeneral = styled(Link)<BoxProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.radius};
  position: ${(props) => props.position};
  border: ${(props) => props.border};
  padding: ${(props) => props.padding};
  max-width: ${(props) => props.maxwidth};
  margin-top: ${(props) => props.marginTop};
  margin-bottom: ${(props) => props.marginBottom};
  gap: ${(props) => props.gap};
  grid-template-columns: ${(props) => props.columns};
  text-decoration: none;
  color: ${(props) => props.color};
  font-weight: ${(props) => props.fontWeight};
  place-items: ${(props) => props.placeitems};
  min-height: ${(props) => props.minh};

  ${mq[0]} {
    width: ${(props) => props.widthBp1};
  }
  ${mq[1]} {
    width: ${(props) => props.widthBp2};
    height: ${(props) => props.heightBp2};
  }

  &:hover {
    color: ${(props) => props.hovercolor};
    background-color: ${(props) => props.hoverbackground};
    border-color: ${(props) => props.hoverbordercolor};
  }

  &:hover > span {
    scale: 1;
  }
`;
LinkGeneral.defaultProps = {
  display: "flex",
  justify: "center",
  alignitems: "center",
  width: "100%",
  height: "100%",
};

export const Form = styled.form<FromProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.radius};
  position: ${(props) => props.position};
  border: ${(props) => props.border};
  padding: ${(props) => props.padding};
  max-width: ${(props) => props.maxwidth};
  flex-wrap: ${(props) => props.flexwrap};
  max-height: ${(props) => props.maxheight};

  ${mq[0]} {
    width: ${(props) => props.widthBp1};
  }
  ${mq[1]} {
    width: ${(props) => props.widthBp2};
    height: ${(props) => props.heightBp2};
  }
`;

Form.defaultProps = {
  display: "flex",
  justify: "center",
  alignitems: "center",
  width: "100%",
  height: "100%",
};

export const ImageGeneral = styled(Image)<ImageProps>`
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  border-radius: ${(props) => props.borderradius};
  object-fit: cover;
`;

export const Figure = styled.figure<FigureProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  border-radius: ${(props) => props.radius};
  margin: 0;
  letter-spacing: 0;
  word-spacing: 0;
  font-size: 0;
`;

Figure.defaultProps = {
  width: "100%",
  height: "100%",
};

export const Title = styled.h1<TitleProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  font-size: ${(props) => props.fontSize};
  font-weight: ${(props) => props.fontWeight};
  color: ${(props) => props.color};
  position: ${(props) => props.position};
  text-align: ${(props) => props.textAlign};
  align-self: ${(props) => props.alignself};

  ${mq[0]} {
    font-size: ${(props) => props.fontSizeBp1};
  }
  ${mq[1]} {
    font-size: ${(props) => props.fontSizeBp2};
  }
`;
export const Text = styled.span<TextProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  font-size: ${(props) => props.fontSize};
  font-weight: ${(props) => props.fontWeight};
  color: ${(props) => props.color};
  position: ${(props) => props.position};
  white-space: ${(props) => props.wspace};
  text-align: ${(props) => props.textAlign};
  text-overflow: ${(props) => props.textoverflow};
  overflow: ${(props) => props.overflow};
  padding: ${(props) => props.padding};
  border-top: ${(props) => props.bordertop};
  border-bottom: ${(props) => props.borderbottom};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.borderradius};
  align-items: ${(props) => props.aligntems};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  box-shadow: ${(props) => props.boxshadow};
  align-self: ${(props) => props.alignself};
  flex-direction: ${(props) => props.flexDirection};
  top: ${(props) => props.top};
  left: ${(props) => props.left};
  right: ${(props) => props.right};
  margin-top: ${(props) => props.margintop};
  border: ${(props) => props.border};
  /* animation: ${(props) => props.animationName}
    ${(props) => props.animationControl}; */
  max-width: ${(props) => props.maxwidth};

  ${mq[0]} {
    font-size: ${(props) => props.fontSizeBp1};
  }
  ${mq[1]} {
    font-size: ${(props) => props.fontSizeBp2};
  }
`;
export const SeparatorSpan = styled.span<SeparatorSpanProps>`
  width: ${(props) => props.width};
  border-top: ${(props) => props.borderTop};
  margin-top: ${(props) => props.marginTop};
  margin-bottom: ${(props) => props.marginBottom};
`;

export const FormControlGeneral = styled(FormControl)({
  "& label.Mui-focused": {
    color: "#5290c4",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "#B2BAC2",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#4479B4",
      padding: 0,
    },

    "& input": {
      padding: 12,
    },
    "&:hover fieldset": {
      borderColor: "#4479B4",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#002077",
    },

    "&.Mui-disabled": {
      pointerEvents: "auto",
      "&:hover fieldset": {
        cursor: "not-allowed",
        borderColor: "rgba(118, 118, 118, 0.5)",
      },
    },
  },
});

export const ButtonPrimary = styled(Button)({
  backgroundColor: "#2b4b8c",
  "&:hover": {
    backgroundColor: "#1b2f6b",
  },
});
export const ButtonLink = styled(Button)({
  color: "#5BA0C3",
  alignSelf: "start",
});

export const ButtonSeconady = styled(Button)<ButtonProps>({
  color: "#5BA0C3",
  alignSelf: "start",
});

const bulqg1 = keyframes`
  0% {
     clip-path: polygon(50% 50%, 0 0, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%);
  }

  12.5% {
     clip-path: polygon(50% 50%, 0 0, 50% 0%, 100% 0%, 100% 0%, 100% 0%, 100% 0%);
  }

  25% {
     clip-path: polygon(50% 50%, 0 0, 50% 0%, 100% 0%, 100% 100%, 100% 100%, 100% 100%);
  }

  50% {
     clip-path: polygon(50% 50%, 0 0, 50% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%);
  }

  62.5% {
     clip-path: polygon(50% 50%, 100% 0, 100% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%);
  }

  75% {
     clip-path: polygon(50% 50%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 50% 100%, 0% 100%);
  }

  100% {
     clip-path: polygon(50% 50%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 0% 100%);
  }
`;

const oaa3wk = keyframes`
  0% {
     transform: scaleY(1) rotate(0deg);
  }

  49.99% {
     transform: scaleY(1) rotate(135deg);
  }

  50% {
     transform: scaleY(-1) rotate(0deg);
  }

  100% {
     transform: scaleY(-1) rotate(-135deg);
  }
`;

export const pulseAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0px rgba(36, 138, 1, 0.19);
  }
  100% {
    box-shadow: 0 0 0 20px rgba(36, 138, 1, 0)
  }
`;

export const backgroundAnimation = keyframes`
  0% {
    background-color: #FFF;
    color: rgb(186, 186, 186);
    border: 1px solid rgb(192, 192, 192);
  }

  50% { 
    background-color: rgb(0, 154, 68);
    border-color: transparent;
    color: #FFF;
    box-shadow: rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px;
  }
  
  100% {
    background-color: #FFF;
    color: rgb(186, 186, 186);
    border: 1px solid rgb(192, 192, 192);
  }
`;

export const Indicator = styled.div<BoxProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.radius};
  position: ${(props) => props.position};
  border: ${(props) => props.border};
  padding: ${(props) => props.padding};
  max-width: ${(props) => props.maxwidth};
  margin-top: ${(props) => props.marginTop};
  margin-bottom: ${(props) => props.marginBottom};
  gap: ${(props) => props.gap};
  grid-template-columns: ${(props) => props.columns};
  box-shadow: ${(props) => props.boxShadow};
  border-top: ${(props) => props.bordertop};
  flex-wrap: ${(props) => props.flexwrap};
  overflow: ${(props) => props.overflow};
  cursor: ${(props) => props.cursor};
  grid-template-columns: ${(props) => props.columns};
  align-self: ${(props) => props.alignself};
  align-content: ${(props) => props.aligncontent};
  aspect-ratio: ${(props) => props.aspectratio};
  color: ${(props) => props.color};
  font-size: ${(props) => props.fontsize};
  font-weight: ${(props) => props.fontWeight};
  animation: ${pulseAnimation} 2s infinite;
`;

Indicator.defaultProps = {
  display: "flex",
  justify: "center",
  alignitems: "center",
  width: "100%",
  height: "100%",
};

export const TextPulse = keyframes`
  0%,
  50%,
  100% {
	opacity: 1;
  }

  25%,
  75% {
	opacity: 0.1;
  }
`;

const TextIndiactor = styled.span<TextProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  font-size: ${(props) => props.fontSize};
  font-weight: ${(props) => props.fontWeight};
  color: ${(props) => props.color};
  position: ${(props) => props.position};
  white-space: ${(props) => props.wspace};
  text-align: ${(props) => props.textAlign};
  text-overflow: ${(props) => props.textoverflow};
  overflow: ${(props) => props.overflow};
  padding: ${(props) => props.padding};
  border-top: ${(props) => props.bordertop};
  border-bottom: ${(props) => props.borderbottom};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.borderradius};
  align-items: ${(props) => props.aligntems};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  box-shadow: ${(props) => props.boxshadow};
  align-self: ${(props) => props.alignself};
  flex-direction: ${(props) => props.flexDirection};
  top: ${(props) => props.top};
  left: ${(props) => props.left};
  margin-top: ${(props) => props.margintop};
  border: ${(props) => props.border};

  ${mq[0]} {
    font-size: ${(props) => props.fontSizeBp1};
  }
  ${mq[1]} {
    font-size: ${(props) => props.fontSizeBp2};
  }
`;

export const LoadingSecondarySmall = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 3.8px solid #e7e8e8;
  animation: ${bulqg1} 0.8s infinite linear alternate,
    ${oaa3wk} 1.6s infinite linear;
`;
export const LoadingPrimarySmall = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 3.8px solid #2b4b8c;
  animation: ${bulqg1} 0.8s infinite linear alternate,
    ${oaa3wk} 1.6s infinite linear;
`;

export const LoadingPrimaryMedium = styled.span`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 9px solid #2b4b8c;
  animation: ${bulqg1} 0.8s infinite linear alternate,
    ${oaa3wk} 1.6s infinite linear;
`;
const customAni = keyframes`
  /* 0% {
	animation-timing-function: ease-out;
	transform: scale(1);
	transform-origin: center center;
  }

  10% {
	animation-timing-function: ease-in;
	transform: scale(0.91);
  }

  17% {
	animation-timing-function: ease-out;
	transform: scale(0.98);
  }

  33% {
	animation-timing-function: ease-in;
	transform: scale(0.87);
  }

  45% {
	animation-timing-function: ease-out;
	transform: scale(1);
  } */

   0%{
    opacity: 0;
   }

   5%{
    opacity: 1;
   }

   10%{
    opacity: 1;
   }

   50%{
    opacity: 1;
   }

   90%{
    opacity: 1;
   }

   95%{
    opacity: 1;
   }


   100%{
    opacity: 0;
   }
`;

export const AlertDialog = styled.div<BoxProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  display: ${(props) => props.display};
  justify-content: ${(props) => props.justify};
  align-items: ${(props) => props.alignitems};
  flex-direction: ${(props) => props.flexDirection};
  background-color: ${(props) => props.backgroundcolor};
  border-radius: ${(props) => props.radius};
  position: ${(props) => props.position};
  border: ${(props) => props.border};
  padding: ${(props) => props.padding};
  animation: ${customAni} 4s cubic-bezier(0.21, 1.02, 0.73, 1) 0s 1 normal
    forwards;
  color: ${(props) => props.color};
  gap: ${(props) => props.gap};
  grid-template-columns: ${(props) => props.columns};
  top: ${(props) => props.top};
  max-width: ${(props) => props.maxwidth};
  align-self: ${(props) => props.alignself};
  justify-self: ${(props) => props.justifyself};
  box-shadow: ${(props) => props.boxShadow};
`;

AlertDialog.defaultProps = {
  display: "grid",
  width: "100%",
  maxwidth: "400px",
  height: "auto",
  justify: "space-between",
  padding: "1rem",
  boxShadow:
    "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
  position: "absolute",
  radius: "8px",
  columns: "10% 80% 10%",
  alignitems: "center",
};

export const DatePickerGeneral = styled(DatePicker)({
  "& .MuiOutlinedInput-root": {
    "& .MuiInputBase-input": {
      padding: 12,
    },
    "& fieldset": {
      borderColor: "#E0E3E7",
      borderRadius: 8
    },
    "&:hover fieldset": {
      borderColor: "#5290c4",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#5290c4",
    },
  },
});

export const ProgressBar = styled(LinearProgress)({
  height: "100%",
  backgroundColor: "transparent",
  borderRadius: "4px",

  "& .MuiLinearProgress-bar": {
    borderRadius: "4px",
    backgroundColor: "rgb(0, 154, 68, 0.3)",
  },
});

export const PaginiationGeneral = styled(Pagination)({
  ".MuiPaginationItem-root": {
    color: "rgb(91, 160, 195)",
    fontSize: "1rem",
    "&.Mui-selected": {
      backgroundColor: "rgb(91, 160, 195)",
      color: "#fff",
    },
  },
});

export const SwitchGeneral = styled(Switch)({
  padding: 0,
  height: 24,
  width: 44,
  borderRadius: 50,
  "& .MuiSwitch-track": {
    backgroundColor: "rgb(200, 202, 203)",
  },
  "& .MuiSwitch-switchBase.Mui-checked": {
    color: "rgb(91, 160, 195)",
    "&:hover": {
      backgroundColor: "rgb(91, 160, 195, 0.2)",
    },
  },
  "& .MuiSwitch-thumb": {
    width: 18,
    height: 18,
    backgroundColor: "#fff",
  },
  "& .MuiSwitch-switchBase": {
    padding: 3,
  },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
    backgroundColor: "rgb(91, 160, 195, 0.8)",
    opacity: 1,
  },
});

export const CircleSpan = styled.span<CircleSpanProps>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #fff;
  scale: ${(props) => props.scale};
  transition: scale 0.2s ease-in;
  justify-self: center;
`;

export const CheckboxGeneral = styled(Checkbox)({
  "&.Mui-checked": {
    color: "rgb(91, 160, 195)",
  },
});

interface StyledTabsProps {
  children?: React.ReactNode;
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}
