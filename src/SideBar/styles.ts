import styled from "@emotion/styled";
import {
  PropsContainerSideBar,
  PropsSideBarItem,
  CircleSpanProps,
  PropsSideBarBody,
} from "./interfacesStyles";
import Link from "next/link";

const breakpoints = [320, 480, 768, 976, 1280, 1440];

const mq = breakpoints.map((bp) => `@media (min-width: ${bp}px)`);

export const ContainerSideBar = styled.div<PropsContainerSideBar>`
  width: 100%;
  height: 100vh;
  display: flex;
  background-color: #1b2f6b;
  position: absolute;
  padding: 20px;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  left: ${(props) => props.left};
  transition: left 0.4s ease-in-out;
  z-index: 5;
  top: 0;

  ${mq[1]} {
    width: 300px;
  }

  ${mq[4]} {
    left: -308px;
  }
`;

export const SideBarHeader = styled.div`
  height: auto;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  ${mq[4]} {
    justify-content: center;
  }
`;

export const ContainerLogo = styled.figure`
  width: 180px;
  height: auto;
  margin: 0;
  letter-spacing: 0;
  word-spacing: 0;
  font-size: 0;
`;

export const SideBarBody = styled.div<PropsSideBarBody>`
  display: flex;
  flex-direction: column;
  justify-content: ${(props) => props.justifycontent};
  overflow: auto;
  width: 100%;
  height: calc(100% - 61px);
  align-items: center;
`;

export const SideBarItem = styled.div<PropsSideBarItem>`
  cursor: pointer;
  display: grid;
  height: 48px;
  min-height: 48px;
  width: 100%;
  border-radius: 6px;
  padding: 8px 16px;
  grid-template-columns: 10% 65% 10%;
  font-weight: 500;
  border: 1px solid transparent;
  color: ${(props) => props.color};
  border: ${(props) => props.border};
  background-color: ${(props) => props.backgroundcolor};

  :hover {
    color: rgb(238, 238, 239);
    background-color: rgba(114, 117, 120, 0.163);
    border-color: rgba(137, 140, 142, 0.112);
  }
`;

export const SideBarLink = styled(Link)<PropsSideBarItem>`
  display: grid;
  height: 48px;
  min-height: 48px;
  justify-content: space-between;
  border-radius: 6px;
  padding: 8px 16px;
  grid-template-columns: 10% 65% 10%;
  align-items: center;
  font-weight: 500;
  color: ${(props) => props.color};
  border: ${(props) => props.border};
  background-color: ${(props) => props.backgroundcolor};
  :hover {
    color: rgb(238, 238, 239);
    background-color: rgba(114, 117, 120, 0.163);
    border-color: rgba(137, 140, 142, 0.112);
  }
`;

export const SeparatorSpan = styled.span`
  width: 100%;
  border-top: 1px solid rgb(231, 232, 232);
  margin-bottom: 12px;
`;

export const SideBarSubItemLink = styled(Link)<PropsSideBarItem>`
  display: grid;
  width: 100%;
  height: 48px;
  min-height: 48px;
  justify-content: space-between;
  border-radius: 6px;
  padding: 8px 16px;
  grid-template-columns: 10% 65% 10%;
  align-items: center;
  font-weight: 500;
  color: ${(props) => props.color};
  border: ${(props) => props.border};
  background-color: ${(props) => props.backgroundcolor};
  :hover {
    color: rgb(238, 238, 239);
    background-color: rgba(114, 117, 120, 0.163);
    border-color: rgba(137, 140, 142, 0.112);
  }

  &:hover > span {
    scale: 1;
  }
`;

export const CircleSpan = styled.span<CircleSpanProps>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #fff;
  scale: ${(props) => props.scale};
  transition: scale 0.2s ease-in;
  justify-self: center;
`;
