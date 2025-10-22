"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { surveyQuestions } from "@/data/surveyQuestions";
import { ChatBubble } from "@/components/ChatBubble";
import { SurveyProgress } from "@/components/SurveyProgress";
import { useCommitStore } from "@/store/useCommitStore";

export default function SurveyPage() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [mirrorVisible, setMirrorVisible] = useState(false);
  const setAddictionEntry = useCommitStore((state) => state.setAddictionEntry);

  const currentQuestion = useMemo(
    () => surveyQuestions[answers.length],
    [answers.length]
  );

  const handleSubmit = () => {
    if (!currentAnswer.trim()) {
      return;
    }
    const nextAnswers = [...answers, currentAnswer.trim()];
    setAnswers(nextAnswers);
    setCurrentAnswer("");

    if (nextAnswers.length === surveyQuestions.length) {
      setMirrorVisible(true);
      const [habit, since, frustration, attempts, disclosure, futureBreak] = nextAnswers;
      setAddictionEntry({
        habit,
        since,
        frustration,
        attempts,
        disclosure,
        futureBreak
      });
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 py-16">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.4em] text-white/50">Commit / Intake</p>
        <h1 className="text-4xl font-semibold text-white">Let’s unmask the habit.</h1>
        <p className="text-white/60">
          Answer like you would if someone finally called you out. Honesty is the only exit.
        </p>
      </div>

      <SurveyProgress current={answers.length} total={surveyQuestions.length} />

      <div className="flex min-h-[420px] flex-col gap-4 rounded-3xl bg-white/5 p-8">
        {surveyQuestions.slice(0, answers.length + 1).map((question, idx) => (
          <div key={question.id} className="flex flex-col gap-3">
            <ChatBubble role="coach">{question.question}</ChatBubble>
            {answers[idx] && <ChatBubble role="user">{answers[idx]}</ChatBubble>}
          </div>
        ))}

        {currentQuestion && answers.length < surveyQuestions.length && (
          <div className="mt-auto">
            <label className="text-xs uppercase tracking-[0.4em] text-white/40">
              Your answer
            </label>
            <textarea
              value={currentAnswer}
              onChange={(event) => setCurrentAnswer(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder={currentQuestion.placeholder}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-background-light/80 p-4 text-white/80 shadow-inner focus:border-accent-orange focus:outline-none focus:ring-2 focus:ring-accent-orange/40"
              rows={2}
            />
            <button onClick={handleSubmit} className="cta-button mt-3">
              Send
            </button>
          </div>
        )}
      </div>

      {mirrorVisible && (
        <div className="glass-panel space-y-4 p-8 text-center">
          <h2 className="text-2xl font-semibold text-accent-orange">
            You think you’re in control, but your habit is controlling you.
          </h2>
          <p className="text-white/70">
            Commit turns that sting into a system. Buy your freedom plan and stay watched by
            mentors, data, and your future self.
          </p>
          <Link href="/pricing" className="cta-button">
            Buy Your Freedom Plan
          </Link>
        </div>
      )}
    </div>
  );
}
