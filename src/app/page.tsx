import { Sidebar } from "@/components/Sidebar";
import { MainFeed } from "@/components/MainFeed";
import { RightPanel } from "@/components/RightPanel";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-terminal-bg">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <MainFeed />
        <RightPanel />
      </div>
    </div>
  );
}
