// "use client";

// import { Header } from "@/src/Header";
// import { SideBarMenu } from "@/src/SideBar";
import { Container } from "@/src/styles";
// import { useState } from "react";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const [openSideBar, setOpenSideBar] = useState(false);

  return (
    <Container
      display="grid"
      gridRows="60px 1fr"
      columns="1fr"
      gridColumnsBp1="300px 1fr"
    >
      {/* <Header openSideBar={openSideBar} setOpenSideBar={setOpenSideBar} />
      <SideBarMenu openSideBar={openSideBar} setOpenSideBar={setOpenSideBar} /> */}
      {children}
      5
    </Container>
  );
}
