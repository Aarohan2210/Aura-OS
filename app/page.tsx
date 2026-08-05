export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      <nav className="flex items-center justify-between px-10 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">Aura-OS</h1>

        <button className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-500 transition">
          Login
        </button>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-6xl font-extrabold leading-tight">
          Build Your Business with AI
        </h1>

        <p className="mt-6 max-w-3xl text-xl text-gray-300">
          Aura-OS is your AI Operating System for Marketing, Sales,
          Productivity, CRM and Business Automation.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-500">
            Get Started
          </button>

          <button className="rounded-xl border border-white/20 px-8 py-4 hover:bg-white/10">
            Watch Demo
          </button>
        </div>

      </section>

    </main>
  );
}