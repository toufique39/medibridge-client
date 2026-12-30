import Link from "next/link";
import { Bot } from "lucide-react";

export default function AiButton() {
  return (
    <Link href="/ai-assistant" aria-label="AI Health Assistant" title="AI Health Assistant" className="fixed bottom-5 right-20 z-50 flex size-11 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg hover:bg-teal-700">
      <Bot className="size-5" />
    </Link>
  );
}
