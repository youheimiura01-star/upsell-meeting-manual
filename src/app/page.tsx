"use client";

import { useState } from "react";
import { BookOpen, MessageCircle } from "lucide-react";
import { ManualViewer } from "@/components/manual/ManualViewer";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { MANUAL_SECTIONS } from "@/lib/manual-sections";

type View = "manual" | "chat";

export default function Home() {
  const [view, setView] = useState<View>("manual");

  return (
    <div className="flex h-screen flex-col bg-surface">
      {/* Header */}
      <header className="flex items-center justify-between border-b-2 border-accent-500 bg-primary-600 px-4 py-2.5">
        <div>
          <h1 className="text-sm font-bold text-accent-500">MTG獲得ガイド</h1>
          <p className="text-xs text-white/60">CS担当向け アップセル・クロスセル支援</p>
        </div>
        {/* View Toggle */}
        <div className="flex rounded-lg bg-white/10 p-0.5">
          <button
            onClick={() => setView("manual")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === "manual"
                ? "bg-white text-primary-600"
                : "text-white/80 hover:text-white"
            }`}
          >
            <BookOpen size={14} />
            マニュアル
          </button>
          <button
            onClick={() => setView("chat")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === "chat"
                ? "bg-white text-primary-600"
                : "text-white/80 hover:text-white"
            }`}
          >
            <MessageCircle size={14} />
            AIに質問
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-hidden">
        {view === "manual" ? (
          <ManualViewer sections={MANUAL_SECTIONS} />
        ) : (
          <ChatPanel />
        )}
      </main>
    </div>
  );
}
