"use client";
import { useEffect, useState } from "react";

export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" }));
    f(); const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">İST {t || "--:--:--"}</span>;
}
