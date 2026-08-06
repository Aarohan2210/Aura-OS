import Sidebar from "@/components/Sidebar";
import Greeting from "@/components/Greeting";
import ContextPanel from "@/components/ContextPanel";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-black text-white">

      <Sidebar />

      <section className="flex-1 p-10">

        <Greeting />

        <div className="mt-8">
          <input
            type="text"
            placeholder="Ask Aura anything..."
            className="w-full rounded-xl border border-zinc-700 bg-zinc-900 p-5 text-lg outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900 p-8">
          <h2 className="text-2xl font-bold">
            Conversation
          </h2>

          <p className="mt-4 text-zinc-400">
            Your conversations with Aura will appear here.
          </p>
        </div>

      </section>

      <ContextPanel />

    </main>
  );
}