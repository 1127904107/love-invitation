"use client";

import { useState } from "react";

export default function DatePlanner({
  onFinish,
}: {
  onFinish: (data: {
    date: string;
    place: string;
    dress: string;
  }) => void;
}) {
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("咖啡馆 ☕");
  const [dress, setDress] = useState("");

  return (
    <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">
        抓点儿紧选吧你就 📅
      </h1>

      <label className="block mb-2 font-medium">哪天</label>
      <input
        type="date"
        className="border p-3 rounded-xl w-full mt-1"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <label className="block mt-5 mb-2 font-medium">想让哥带你去哪儿？</label>
      <select
        className="border p-3 rounded-xl w-full mt-1"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      >
        <option>咖啡馆喝冰咖啡 ☕</option>
        <option>海边追蓝眼泪 🌊</option>
        <option>电影院把你看哭成悲伤蛙 🎬</option>
        <option>火锅店吃牛蛙吃兔兔 🍲</option>
        <option>游乐园蹦极去 🎡</option>
        <option>宅家看剧也行 📺</option>
      </select>

      <label className="block mt-5 mb-2 font-medium">穿什么？</label>
      <input
        className="border p-3 rounded-xl w-full mt-1"
        placeholder="比如：白色连衣裙 / 比基尼 / 黑丝"
        value={dress}
        onChange={(e) => setDress(e.target.value)}
      />

      <button
        onClick={() =>
          onFinish({
            date,
            place,
            dress,
          })
        }
        className="bg-pink-500 text-white w-full mt-6 p-3 rounded-xl text-lg font-semibold"
      >
        继续 ❤️
      </button>
    </div>
  );
}