"use client";
import { useEffect } from "react";

export default function ThemeToggle() {
  useEffect(() => { try { document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark"); } catch {} }, []);
  const flip = () => { const dark = document.documentElement.classList.toggle("dark"); try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} };
  return <button onClick={flip} aria-label="Toggle dark mode" className="fixed bottom-5 right-5 z-50 size-11 rounded-full border bg-white shadow">🌓</button>;
}
