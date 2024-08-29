import styled from "@emotion/styled";


const breakpoints = [320, 480, 768, 976, 1280, 1440];
const mq = breakpoints.map((bp) => `@media (min-width: ${bp}px)`);

export const ContainerHeader = styled.div`
  height: 64px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  background-color: rgb(255, 255, 255, 0.9);
  z-index: 2;
  position: fixed;
  top: 0;
  box-shadow: rgba(137, 140, 142, 0.06) 0px 4px 3px, rgba(114, 117, 120, 0.07) 0px 2px 5px;

  ${mq[4]} {
    width: calc(100% - 300px);
    right: 0;
    justify-content: flex-end;
  }
`;
