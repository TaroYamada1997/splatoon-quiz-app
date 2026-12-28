import type { Metadata } from "next";
import QuizGame from "@/components/quiz-game";

export const metadata: Metadata = {
  title: "スプラトゥーン3 サブ・スペシャル当てクイズ【無料】",
  description:
    "スプラトゥーン3のメインブキを見て、サブとスペシャルの組み合わせを当てる無料クイズ。",
};

export default function ReverseQuizPage() {
  return <QuizGame mode="kit" />;
}
