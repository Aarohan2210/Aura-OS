type Props = {
  role: "user" | "assistant";
  message: string;
};

export default function ChatMessage({ role, message }: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex mb-6 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-2xl rounded-2xl px-5 py-4 ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-zinc-900 border border-zinc-800"
        }`}
      >
        {message}
      </div>
    </div>
  );
}