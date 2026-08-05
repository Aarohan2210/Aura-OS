import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="flex flex-col items-center justify-center py-32 text-center">
        <h1 className="text-6xl font-bold">
          Your AI Operating System
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          One platform to manage AI, CRM, Marketing,
          Analytics and Business Operations.
        </p>
      </section>
    </main>
  );
}