
import { Header } from "@/src/Header";
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

      <div className="w-full h-full overflow-auto">
        <Header />
        <div className="h-16 w-5"></div>
        <div className="w-full h-[calc(100%-64px)] xl:pl-[300px]">
          {children}
        </div>
      </div>
   
  );
}
