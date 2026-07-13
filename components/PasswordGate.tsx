"use client";

import { useState } from "react";

export default function PasswordGate({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const [code, setCode] = useState("");

  const checkCode = () => {
    if (code === "20260410") {
      onSuccess();
    } else {
      alert("这都忘啦？揍你啊~💔");
    }
  };

  return (
    <div className="bg-white p-10 rounded-3xl shadow-xl w-[400px] text-center">
      <h1 className="text-3xl mb-4">🔐</h1>
      <h1 className="text-3xl font-bold">
  超级难忘的密码，记得吗？💖
</h1>

<p className="text-pink-700 mt-2 text-center">
  🌸 第一次听你唱歌是哪一天 ❤️
</p>

      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="提示一下是4月"
        className="border p-3 rounded-xl w-full"
      />

      <button
        onClick={checkCode}
        className="mt-4 px-6 py-3 bg-pink-500 text-white rounded-xl"
      >
        确认 ❤️
      </button>
    </div>
  );
}