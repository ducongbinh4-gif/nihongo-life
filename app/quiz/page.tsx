"use client";

import AppShell from "@/components/AppShell";
import MarkProgressButton from "@/components/MarkProgressButton";
import { getQuizItems } from "@/lib/quiz";
import { useEffect, useState } from "react";

export default function QuizPage() {
  const [quizItems, setQuizItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    async function loadQuiz() {
      try {
        const data = await getQuizItems();
        setQuizItems(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadQuiz();
  }, []);

  const current = quizItems[currentIndex];

  function chooseAnswer(answer: string) {
    if (answered) return;

    setSelected(answer);
    setAnswered(true);

    if (answer === current.correct_answer) {
      setScore((prev) => prev + 1);
    }
  }

  function nextQuestion() {
    if (currentIndex + 1 >= quizItems.length) {
      setFinished(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelected("");
    setAnswered(false);
  }

  function restartQuiz() {
    setCurrentIndex(0);
    setSelected("");
    setScore(0);
    setAnswered(false);
    setFinished(false);
  }

  if (loading) {
    return (
      <AppShell>
        <p className="text-slate-500">
          Đang chuẩn bị bài luyện tập...
        </p>
      </AppShell>
    );
  }

  if (quizItems.length === 0) {
    return (
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">📝 Luyện tập</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Luyện tập sau bài học
          </h2>

          <p className="mt-3 text-slate-600">
            Hiện chưa có bài luyện tập nào.
          </p>
        </section>
      </AppShell>
    );
  }

  if (finished) {
    return (
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">🎉 Hoàn thành</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Bạn đã hoàn thành bài luyện tập
          </h2>

          <p className="mt-3 text-xl text-slate-600">
            Bạn trả lời đúng {score}/{quizItems.length} câu hỏi.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={restartQuiz} className="btn-primary">
              Làm lại bài
            </button>

            <MarkProgressButton
              itemType="quiz"
              itemId={`quiz-score-${Date.now()}`}
            />
          </div>
        </section>
      </AppShell>
    );
  }

  const options = [
    current.option_a,
    current.option_b,
    current.option_c,
    current.option_d,
  ].filter(Boolean);

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">📝 Luyện tập</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Kiểm tra nhanh kiến thức
        </h2>

        <p className="mt-3 text-slate-600">
          Câu {currentIndex + 1}/{quizItems.length}
        </p>
      </section>

      <div className="card mx-auto mt-6 max-w-3xl p-8">
        <div className="mb-4 flex flex-wrap gap-2">
          {current.level && <span className="pill">{current.level}</span>}
          {current.topic && <span className="pill">{current.topic}</span>}
        </div>

        <h3 className="text-2xl font-black text-brand-navy">
          {current.question}
        </h3>

        <div className="mt-6 space-y-3">
          {options.map((option) => {
            const isCorrect = option === current.correct_answer;
            const isSelected = option === selected;

            let className =
              "w-full rounded-2xl border border-slate-200 bg-white p-4 text-left font-bold transition";

            if (answered && isCorrect) {
              className =
                "w-full rounded-2xl border border-green-500 bg-green-50 p-4 text-left font-bold text-green-700";
            } else if (answered && isSelected && !isCorrect) {
              className =
                "w-full rounded-2xl border border-red-500 bg-red-50 p-4 text-left font-bold text-red-700";
            }

            return (
              <button
                key={option}
                onClick={() => chooseAnswer(option)}
                className={className}
              >
                {option}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            {selected === current.correct_answer ? (
              <p className="font-black text-green-600">
                Chính xác! 🎉
              </p>
            ) : (
              <p className="font-black text-red-600">
                Chưa đúng. Đáp án đúng là: {current.correct_answer}
              </p>
            )}

            {current.explanation && (
              <p className="mt-3 text-slate-600">
                {current.explanation}
              </p>
            )}

            <button onClick={nextQuestion} className="btn-primary mt-5">
              {currentIndex + 1 >= quizItems.length
                ? "Xem kết quả"
                : "Câu tiếp theo"}
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}