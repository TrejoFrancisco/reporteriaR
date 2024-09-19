import styled from "@emotion/styled";
import {
  PropsCardProtocolo,
  PropsFlowContainer,
  PropsMessageCard,
  PropsTextColor,
  PropsTitleSeccion,
} from "./interfaces";

const breakpoints = [480, 768, 992];

const mq = breakpoints.map((bp) => `@media (min-width: ${bp}px)`);

export const ContainerMain = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr;
  align-content: start;
  position: relative;
`;

export const ContainerAutomation = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  padding: 24px;
`;

export const TitleSeccion = styled.h2<PropsTitleSeccion>`
  width: ${(props) => props.width};
  margin: 24px 0 0 0;
  ${mq[1]}{
    width: ${(props) => props.widthBp2};
  }
`;

export const ContainerCardsProtocolos = styled.div`
  width: 100%;
  height: auto;
  padding: 0px 20px;
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  row-gap: 20px;
`;

export const CardProtocolo = styled.div<PropsCardProtocolo>`
  width: 100%;
  border-radius: 6px;
  box-shadow: ${(props) => props.boxshadow};
  background-color: ${(props) => props.backgroundcolor};
  max-width: 260px;
  min-width: 200px;
  padding: 20px 30px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;

export const TitleCardProtocolo = styled.h3<PropsTextColor>`
  font-size: 0.85rem;
  margin: 2px 0;
  width: 50%;
  color: ${(props) => props.color};
  font-weight: ${(props) => props.fontWeight};
`;

export const IDContainter = styled.p<PropsTextColor>`
  font-weight: 600;
  color: ${(props) => props.color};
  font-size: 1.25rem;
  width: 100%;
`;

export const DateContainer = styled.p<PropsTextColor>`
  font-weight: 600;
  color: ${(props) => props.color};
  margin: 0;
`;
export const ContainerFlow = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  padding: 8px 0;
  border-radius: 6px;
  box-shadow: rgba(114, 117, 120, 0.14) 0px 9px 16px,
    rgba(179, 181, 183, 0.38) 0px 2px 2px;
  background-color: #fff;
  flex-direction: column;
`;

export const ContainerLogs = styled.div`
    width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  border-radius: 6px;
  box-shadow: rgba(114, 117, 120, 0.14) 0px 9px 16px,
    rgba(179, 181, 183, 0.38) 0px 2px 2px;
  background-color: #fff;
  padding: 24px;
  gap: 1.5rem;
`;

export const FlowContainer = styled.div<PropsFlowContainer>`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: ${(props) => props.borderbottom};
  padding: 16px;
  opacity: ${(props) => props.opacity};
`;

export const TitlesContainer = styled.div`
  height: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const Label = styled.label<PropsTextColor>`
  font-size: ${(props) => props.fontSize};
  color: ${(props) => props.color};
  font-weight: ${(props) => props.fontWeight};
  width: ${(props) => props.width};
`;

export const SectionMessages = styled.div`
  width: 100%;
  display: grid;
  /* height: 100%; */
  justify-items: center;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  grid-template-rows: 1fr 80px;
  grid-template-columns: 1fr;
  border-radius: 6px;
  box-shadow: rgba(114, 117, 120, 0.14) 0px 9px 16px,
    rgba(179, 181, 183, 0.38) 0px 2px 2px;
  background-color: #fff;
  padding: 24px;
  gap: 1.5rem;
  .MuiTableContainer-root {
    display: none;
  }
  ${mq[2]} {
    .MuiTableContainer-root {
      display: flex;
    }
  }
`;

export const FormMessage = styled.form`
  width: 90%;
  display: flex;
  gap: 1rem;
  grid-template-columns: 1fr;
  background-color: #fff;
  border-radius: 1.5rem;
  padding: 1.5rem;
  max-width: 600px;
  justify-content: space-evenly;
  flex-wrap: wrap;
`;

export const TextFormMessage = styled.label`
  width: 100%;
  color: rgb(114, 117, 120);
  font-size: 0.875rem;
  ${mq[1]} {
    grid-area: 2 / 1 / 3 / 3;
  }

  ${mq[2]} {
    grid-area: 2 / 1 / 3 / 2;
  }
`;

export const TitleNewMessage = styled.label`
  font-size: 1.25rem;
  width: 100%;
  color: rgb(91, 160, 195);
  font-weight: 600;
  height: 60px;
`;

export const HeaderSection = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  align-items: end;
  justify-content: space-between;
`;

export const TextNewMessage = styled.span`
  color: #fff;
  display: none;
  @media (min-width: 900px) {
    display: flex;
  }
`;

export const TextDropDown = styled.p`
  display: none;
  margin: 0;
  @media (min-width: 900px) {
    display: flex;
  }
`;

export const ContainerCardsMessages = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  row-gap: 20px;
  ${mq[2]} {
    display: none;
  }
`;

export const CardMessage = styled.div<PropsMessageCard>`
  width: 100%;
  border-radius: 6px;
  border: 1px solid rgb(231, 232, 232);
  max-width: 260px;
  min-width: 200px;
  padding: 20px 30px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  border-color: ${(props) => props.bordercolor};
  box-shadow: ${(props) => props.boxshadow};
`;

export const ContainerMessage = styled.div`
  margin: 0;
  color: rgb(91, 160, 195);
  width: 100%;
  font-weight: 600;
`;

export const DateMessageText = styled.span`
  width: 100%;
  color: rgb(175, 177, 178);
  font-size: 0.875rem;
`;

export const TitleConfirmMessage = styled.span`
  width: 100%;
  font-weight: 600;
  text-align: center;
`;

export const TitleIVRAutomation = styled.span`
  width: 100%;
  color: rgb(175, 177, 178);
  font-size: 1.25rem;
  padding: 20px;
  border-bottom: 1px solid rgb(231, 232, 232);
`;

export const FormIVRAutomation = styled.div`
  display: flex;
  padding: 0px 20px 20px 0;
  flex-wrap: wrap;
  width: 100%;
  justify-content: space-evenly;
  row-gap: 1rem;
`;

export const ContainerInput = styled.div`
  height: 70px;
  width: 100%;
  max-width: 220px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

export const LabelInput = styled.span`
  width: 100%;
  font-size: 0.925rem;
`;

export const ContainerMainIVR = styled.div`
  width: 100%;
  display: grid;
`;

export const ContainerSection = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  height: auto;
  ${mq[2]} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ButtonEdit = styled.button`
  height: 40px;
  width: 80px;
  border: none;
  color: #1b2f6b;
  cursor: pointer;
  background-color: transparent;
  font-weight: 600;
  align-self: end;
  margin-top: 10px;
  margin-right: 10px;
`;

export const ContainerValue = styled.div`
  width: 100%;
  height: 40px;
  padding: 0 14px;
  display: flex;
  align-items: center;
`;
