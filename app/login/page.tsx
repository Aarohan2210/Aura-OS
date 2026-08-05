export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-8">
        <h1 className="mb-6 text-3xl font-bold">
          Welcome Back
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-6 w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3"
        />

        <button className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-500">
          Login
        </button>
      </div>
    </main>
  );
}