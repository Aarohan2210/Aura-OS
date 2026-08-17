"use client";

import { useState } from "react";

type Props = {
  onSend: (text: string) => void;
};

export default function PromptBar({ onSend }: Props) {
  const [text, setText] = useState("");

  function handleSend() {
    onSend(text);
    setText("");
  }

  return (
    <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask Aura anything..."
        className="w-full resize-none bg-transparent text-lg outline-none placeholder:text-zinc-500"
      />

      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-3">
          <button className="rounded-lg px-3 py-2 hover:bg-zinc-800">
            📎
          </button>

          <button className="rounded-lg px-3 py-2 hover:bg-zinc-800">
            🎤
          </button>
        </div>

        <button
          onClick={handleSend}
          className="rounded-xl bg-blue-600 px-6 py-2 font-semibold hover:bg-blue-500"
        >
          Send →
        </button>
      </div>
    </div>
  );
}