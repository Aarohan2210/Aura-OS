import Sidebar from "@/components/Sidebar";
import Greeting from "@/components/Greeting";
import ContextPanel from "@/components/ContextPanel";
import ChatWindow from "@/components/ChatWindow";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <section className="flex-1 p-10">
        <Greeting />
        <ChatWindow />
      </section>

      <ContextPanel />
    </main>
  );
}