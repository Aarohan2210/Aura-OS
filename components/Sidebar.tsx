export default function Sidebar() {
  const items = [
    "🏠 Home",
    "🧠 Memory",
    "🧩 Skills",
    "🤖 AI Team",
    "📁 Projects",
    "⚙️ Settings",
  ];

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950 p-6">
      <h2 className="mb-8 text-2xl font-bold">AURA</h2>

      <nav className="space-y-3">
        {items.map((item) => (
          <button
            key={item}
            className="w-full rounded-lg p-3 text-left hover:bg-zinc-800 transition"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}