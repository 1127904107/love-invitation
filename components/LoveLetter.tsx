"use client";

import { useState } from "react";

export default function LoveLetter({ data }: any) {
  const [copied, setCopied] = useState(false);

  // 自定义文字内容
  const text = `💌 给尕陌一 ❤️

日期：${data?.date}

地点：${data?.place}

穿着：${data?.dress}

跑快快哦！路上不要捡脏东西吃~❤️`;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      // 降级方案：通过选中文本复制
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
    }
    // 2秒后恢复按钮文字
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg">
      <h1 className="text-3xl font-bold text-pink-600 mb-4">
        💌 来自 尕金典 的信
      </h1>

      <pre className="whitespace-pre-wrap text-lg text-gray-800">
        {text}
      </pre>

      <button
        onClick={handleShare}
        className="mt-5 bg-green-500 text-white px-5 py-3 rounded-xl transition"
      >
        {copied ? "✅ 已复制！" : "📲 复制文案并分享"}
      </button>
    </div>
  );
}