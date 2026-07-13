"use client";

import { useEffect, useState, useRef } from "react";

import Envelope from "../components/Envelope";
import PasswordGate from "../components/PasswordGate";
import DatePlanner from "../components/DatePlanner";
import LoveLetter from "../components/LoveLetter";

export default function Home() {
  const [step, setStep] = useState(1);
  const [dateData, setDateData] = useState<any>(null);
  const audioInstance = useRef<HTMLAudioElement | null>(null);  // 保存音频对象
  const audioInited = useRef(false);                            // 防止重复初始化

  // 初始化背景音乐（不播放，等用户交互）
  useEffect(() => {
    // 只初始化一次
    if (audioInited.current) return;
    audioInited.current = true;

    const audio = new Audio("/lagu.mp3");
    audio.loop = true;
    audio.volume = 0.8;
    audioInstance.current = audio;

    // 组件卸载时停止
    return () => {
      audio.pause();
      audioInstance.current = null;
    };
  }, []);

  // 监听用户首次交互（点击或触摸），开始播放音乐
  useEffect(() => {
    const playNow = () => {
      if (audioInstance.current) {
        audioInstance.current.play().catch((err) => {
          console.log("音乐播放失败（可能浏览器限制）", err);
        });
        // 只执行一次，播放后移除监听
        document.removeEventListener("click", playNow);
        document.removeEventListener("touchstart", playNow);
      }
    };

    document.addEventListener("click", playNow);
    document.addEventListener("touchstart", playNow);

    return () => {
      document.removeEventListener("click", playNow);
      document.removeEventListener("touchstart", playNow);
    };
  }, []);

  // 花瓣动画（保持不变）
  useEffect(() => {
    const interval = setInterval(() => {
      const flower = document.createElement("div");
      flower.className = "flower";
      flower.style.left = Math.random() * 100 + "vw";
      flower.style.animationDuration = 3 + Math.random() * 3 + "s";
      document.body.appendChild(flower);
      setTimeout(() => {
        flower.remove();
      }, 6000);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/fotoku.jpg')",
      }}
    >
      {step === 1 && <Envelope onOpen={() => setStep(2)} />}
      {step === 2 && <PasswordGate onSuccess={() => setStep(3)} />}
      {step === 3 && (
        <DatePlanner
          onFinish={(data: any) => {
            setDateData(data);
            setStep(4);
          }}
        />
      )}
      {step === 4 && dateData && <LoveLetter data={dateData} />}
    </main>
  );
}