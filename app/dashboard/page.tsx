export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex">

        {/* Sidebar */}
        <aside className="w-64 border-r border-zinc-800 p-6">
          <h1 className="mb-8 text-2xl font-bold">
            Aura-OS
          </h1>

          <nav className="space-y-4">
            <p className="cursor-pointer hover:text-blue-400">🏠 Dashboard</p>
            <p className="cursor-pointer hover:text-blue-400">🤖 AI Assistant</p>
            <p className="cursor-pointer hover:text-blue-400">📈 Marketing</p>
            <p className="cursor-pointer hover:text-blue-400">👥 CRM</p>
            <p className="cursor-pointer hover:text-blue-400">⚙️ Settings</p>
          </nav>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-10">

          <h1 className="mb-8 text-4xl font-bold">
            Welcome to Aura-OS
          </h1>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-lg font-semibold">
                AI Tasks
              </h2>

              <p className="mt-4 text-4xl font-bold">
                12
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-lg font-semibold">
                Active Clients
              </h2>

              <p className="mt-4 text-4xl font-bold">
                28
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-lg font-semibold">
                Automations
              </h2>

              <p className="mt-4 text-4xl font-bold">
                7
              </p>
            </div>

          </div>

        </section>

      </div>
    </main>
  );
}