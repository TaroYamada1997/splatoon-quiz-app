"use client";

import { useState } from "react";
import Link from "next/link";
import { quizConfigs, quizModes, type QuizMode } from "@/constants/quizConfig";

/** 出題モードの切り替えと難易度の一覧 */
export default function QuizMenu({ children }: { children?: React.ReactNode }) {
  const [mode, setMode] = useState<QuizMode>("weapon");

  return (
    <>
      <div
        role="group"
        aria-label="出題モード"
        className="grid grid-cols-2 gap-1 bg-gray-100 rounded-xl p-1 mb-2 max-w-xl mx-auto"
      >
        {(Object.keys(quizModes) as QuizMode[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className={`rounded-lg px-2 py-3 text-sm sm:text-base font-bold transition-colors ${
              mode === key
                ? "bg-blue-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            {quizModes[key].title}
          </button>
        ))}
      </div>
      <p className="text-center text-sm text-gray-600 mb-4 sm:mb-6">
        {quizModes[mode].description}
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {Object.entries(quizConfigs).map(([key, config]) => (
          <Link
            href={`/quiz/${key}${quizModes[mode].path}`}
            key={key}
            className="block group"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 group-hover:transform group-hover:scale-105 active:scale-95">
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {config.title}
                  </h2>
                  <span className="px-2 sm:px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium">
                    {config.totalQuestions}問
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm sm:text-base">
                  {config.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="text-blue-500 group-hover:text-blue-600 font-medium">
                    チャレンジする →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {children}
      </div>
    </>
  );
}
