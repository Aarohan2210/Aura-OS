export default function Greeting() {
  const hour = new Date().getHours();

  let greeting = "Hello";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <div className="mb-10">
      <h1 className="text-5xl font-bold">
        {greeting} 👋
      </h1>

      <p className="mt-4 text-xl text-zinc-400">
        What would you like to accomplish today?
      </p>
    </div>
  );
}