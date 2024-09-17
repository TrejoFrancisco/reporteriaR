import { Keyframes } from "@emotion/react";

export type ContainerProps = {
  width?: string;
  height?: string;
  display?: string;
  flexDirection?: string;
  justify?: string;
  alignitems?: string;
  padding?: string;
  margin?: string;
  position?: string;
  flexWrap?: string;
   backgroundcolor?: string;
  columns?: string;
  gridRows?: string;
  gridColumnsBp1?: string;
  gridAreaBp1?: string;
  gridArea?: string;
  gridTemplateAreasBp1?: string;
  positionBp1?: string;
  left?: string;
  transition?: string;
  leftB1?: string;
  transitionBp1?: string;
  justifyContentBp1?: string;
  boxShadow?: string;
  svgDisplayBp1?: string;
  overflow?: string;
  gap?: string;
  aligncontent?: string;
  gridautorows?: string;
  displayBp1?: string;
  zindex?: string;
  placeitems?: string;
  radius?: string;
  justifyitems?: string;
  maxwidth?: string;
  maxheight?: string;
  heightBp1?: string;
  border?: string;
  rowgap?: string;
  widthBp1?: string;
  overflowy?: string;
  top?: string;
  bottom?: string;
};

export type BoxProps = {
  width?: string;
  height?: string;
  display?: string;
  flexDirection?: string;
  justify?: string;
  alignitems?: string;
  padding?: string;
  margin?: string;
  position?: string;
  backgroungImage?: string;
  widthBp1?: string;
  widthBp2?: string;
  heightBp2?: string;
  backgroundcolor?: string;
  radius?: string;
  border?: string;
  maxwidth?: string;
  maxHeight?: string;
  boxShadow?: string;
  gap?: string;
  color?: string;
  columns?: string;
  top?: string;
  marginTop?: string;
  marginBottom?: string;
  fontWeight?: string;
  hovercolor?: string;
  hoverbordercolor?: string;
  hoverbackground?: string;
  svgDisplayBp1?: string;
  justifyContentBp1?: string;
  bordertop?: string;
  flexwrap?: string;
  overflow?: string;
  cursor?: string;
  alignself?: string;
  aligncontent?: string;
  aspectratio?: string;
  fontsize?: string;
  animation?: string;
  justifyitems?: string;
  gridareaBp2?: string;
  animationName?: Keyframes | string;
  animationControl?: string;
  displayBp2?: string;
  columnsBp2?: string;
  justifyitemsBp1?: string;
  justifyitemsBp2?: string;
  alignitemsBp2?: string;
  placeitems?: string;
  minh?: string;
  justifyself?: string;
};

export type FromProps = {
  width?: string;
  height?: string;
  display?: string;
  flexDirection?: string;
  justify?: string;
  alignitems?: string;
  padding?: string;
  margin?: string;
  position?: string;
  backgroungImage?: string;
  widthBp1?: string;
  widthBp2?: string;
  heightBp2?: string;
   backgroundcolor?: string;
  radius?: string;
  border?: string;
  maxwidth?: string;
  maxheight?: string;
  flexwrap?: string;
};
export type FigureProps = {
  width?: string;
  height?: string;
  display?: string;
  flexDirection?: string;
  justify?: string;
  alignitems?: string;
  padding?: string;
  margin?: string;
  position?: string;
  radius?: string;
};
export type TitleProps = {
  width?: string;
  height?: string;
  fontSize?: string;
  fontWeight?: string;
  color?: string;
  position?: string;
  fontSizeBp1?: string;
  fontSizeBp2?: string;
  wspace?: string;
  textAlign?: string;
  alignself?: string;
};
export type TextProps = {
  display?: string;
  width?: string;
  height?: string;
  fontSize?: string;
  fontWeight?: string;
  color?: string;
  position?: string;
  fontSizeBp1?: string;
  fontSizeBp2?: string;
  wspace?: string;
  textAlign?: string;
  textoverflow?: string;
  overflow?: string;
  padding?: string;
  bordertop?: string;
  borderbottom?: string;
  backgroundcolor?: string;
  borderradius?: string;
  aligntems?: string;
  justify?: string;
  boxshadow?: string;
  alignself?: string;
  flexDirection?: string;
  top?: string;
  left?: string;
  margintop?: string;
  border?: string;
  animationName?: Keyframes | string;
  animationControl?: string;
  maxwidth?: string;
  right?: string;
};

export type ImageProps = {
  width?: string | number;
  height?: string | number;
  display?: string;
  flexDirection?: string;
  justify?: string;
  alignitems?: string;
  padding?: string;
  margin?: string;
  position?: string;
  borderradius?: string;
};

export type SeparatorSpanProps = {
  width?: string;
  height?: string;
  borderTop?: string;
  marginTop?: string;
  marginBottom?: string;
};

export type ButtonProps = {
  width?: string;
  height?: string;
  maxwidth?: string;
  maxheight?: string;
};

export type CircleSpanProps = {
  scale?: string;
};

export interface StyledTabsProps {
  children?: React.ReactNode;
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}

export interface StyledTabProps {
  label: string;
}
