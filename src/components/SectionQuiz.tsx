import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/tariData';

export const SectionQuiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <section id="uji-wawasan" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-2">
              Evaluasi Interaktif · Uji Wawasan
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Refleksi Pemahaman Seni Tari Nusantara
            </h2>
            <p className="mt-2.5 text-base text-[#57534E]">
              Uji pemahaman Anda terhadap keempat bab materi yang baru dipelajari. Pilih satu jawaban terbaik pada setiap pertanyaan.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              Terjawab {answeredCount}/{totalQuestions}
            </span>
            {submitted && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#DED6C8] rounded-md text-[#1C1917] hover:bg-[#EFECE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div className="mb-8 p-6 bg-[#FFFFFF] border border-[#7C3F12] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#7C3F12]">
                Hasil Evaluasi Anda
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1 tabular-nums">
                Skor: {correctCount} dari {totalQuestions} Benar
              </h3>
              <p className="text-sm text-[#57534E] mt-1">
                {correctCount === totalQuestions
                  ? 'Luar biasa! Anda memahami hakikat, sejarah, fakta unik, dan karakter penari tradisional secara menyeluruh.'
                  : correctCount >= 4
                    ? 'Pemahaman Anda sudah sangat baik. Simak pembahasan di bawah untuk menyempurnakan wawasan Anda.'
                    : 'Terus telusuri keempat bagian materi di atas untuk memperdalam pemahaman budaya tari Nusantara.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 text-sm font-medium bg-[#7C3F12] hover:bg-[#63310D] text-[#FAF7F2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const userChoice = selectedAnswers[q.id];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div
                key={q.id}
                className="bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#7C3F12] mb-2">
                    SOAL 0{qIdx + 1} · {q.sectionRef}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug mb-4">
                    {q.question}
                  </h3>

                  <div className="space-y-2">
                    {q.options.map((option, optIdx) => {
                      const isChosen = userChoice === optIdx;
                      const isRightOption = q.correctIndex === optIdx;

                      let buttonStyle =
                        'bg-[#FAF7F2] border-[#DED6C8] text-[#1C1917] hover:bg-[#EFECE6]';

                      if (!submitted && isChosen) {
                        buttonStyle = 'bg-[#1D3557] border-[#1D3557] text-[#FAF7F2]';
                      } else if (submitted && isRightOption) {
                        buttonStyle = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                      } else if (submitted && isChosen && !isRightOption) {
                        buttonStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full text-left px-4 py-3 text-sm rounded-md border transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${buttonStyle}`}
                        >
                          <span>{option}</span>
                          {submitted && isRightOption && (
                            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                          )}
                          {submitted && isChosen && !isRightOption && (
                            <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitted && (
                  <div className="mt-4 pt-3.5 border-t border-[#DED6C8] text-xs leading-relaxed">
                    <p className={`font-medium mb-1 ${isCorrect ? 'text-[#065F46]' : 'text-[#991B1B]'}`}>
                      {isCorrect ? 'Jawaban Tepat' : 'Pembahasan'}
                    </p>
                    <p className="text-[#57534E]">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={answeredCount < totalQuestions}
              className="px-6 py-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed bg-[#7C3F12] hover:bg-[#63310D] text-[#FAF7F2]"
            >
              {answeredCount < totalQuestions
                ? `Jawab Semua Soal (${answeredCount}/${totalQuestions})`
                : 'Periksa Jawaban Saya'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
