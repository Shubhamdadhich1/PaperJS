import React, { useState } from "react";
import { Check, X, Award, HelpCircle, ArrowRight, RotateCcw } from "lucide-react";

export default function QuizView({ quiz = [], onCompleteLesson, isLessonCompleted }) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = quiz[currentQuestionIdx];
  const isCorrect = selectedOption === currentQuestion?.correctAnswer;

  const handleOptionSelect = (optionIdx) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);
    if (optionIdx === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentQuestionIdx < quiz.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setShowSummary(true);
      onCompleteLesson();
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowSummary(false);
  };

  if (quiz.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 py-10">
        <HelpCircle className="w-10 h-10 opacity-20 mb-2" />
        <p className="text-sm font-mono">No quiz questions available for this module.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#121420]/30 border border-white/5 rounded-2xl overflow-hidden">
      
      {/* Quiz Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center space-x-2.5 text-brand-purple">
          <HelpCircle className="w-5 h-5" />
          <span className="text-xs uppercase font-bold tracking-widest">Concept Check Quiz</span>
        </div>
        
        {!showSummary && (
          <div className="flex items-center space-x-3">
            {/* Progress dots */}
            <div className="hidden sm:flex items-center space-x-1.5">
              {quiz.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx < currentQuestionIdx
                      ? "bg-brand-purple"
                      : idx === currentQuestionIdx
                      ? "bg-brand-purple animate-pulse w-2.5 h-2.5"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-gray-400 font-mono">
              <span className="text-white font-semibold">{currentQuestionIdx + 1}</span>
              <span className="text-gray-600 mx-1">/</span>
              <span>{quiz.length}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto">
        {!showSummary ? (
          <div className="flex flex-col h-full p-6">
            
            {/* Question Text */}
            <div className="text-left mb-6">
              <h3 className="text-base font-bold text-white leading-relaxed">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Options */}
            <div className="flex flex-col space-y-3 mb-6">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOpt = currentQuestion.correctAnswer === idx;
                
                let btnClass = "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/5 text-gray-300";
                
                if (isAnswered) {
                  if (isCorrectOpt) {
                    btnClass = "border-green-500/30 bg-green-500/10 text-green-400";
                  } else if (isSelected) {
                    btnClass = "border-red-500/30 bg-red-500/10 text-red-400";
                  } else {
                    btnClass = "border-white/5 bg-white/[0.01] text-gray-500 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={isAnswered}
                    className={`w-full flex items-center p-4 border rounded-xl text-sm text-left transition-all ${btnClass} ${!isAnswered ? "cursor-pointer" : ""}`}
                  >
                    {/* Option letter badge */}
                    <span className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold mr-3.5 flex-shrink-0 ${
                      isAnswered && isCorrectOpt
                        ? "bg-green-500/20 text-green-400"
                        : isAnswered && isSelected && !isCorrectOpt
                        ? "bg-red-500/20 text-red-400"
                        : "bg-white/5 text-gray-400"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-medium flex-1">{option}</span>
                    {isAnswered && isCorrectOpt && (
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0 ml-2" />
                    )}
                    {isAnswered && isSelected && !isCorrectOpt && (
                      <X className="w-4 h-4 text-red-400 flex-shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Explanation */}
            {isAnswered && (
              <div className={`p-4 border rounded-xl text-left text-sm leading-relaxed mb-6 ${
                isCorrect 
                  ? "bg-green-500/5 border-green-500/10 text-green-300" 
                  : "bg-red-500/5 border-red-500/10 text-red-300"
              }`}>
                <div className="font-bold mb-1.5 flex items-center space-x-1.5">
                  {isCorrect ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Correct!</span>
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4" />
                      <span>Incorrect</span>
                    </>
                  )}
                </div>
                <p className="text-gray-300 text-xs leading-relaxed font-normal">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Next Button — pushed to bottom */}
            <div className="mt-auto flex items-center justify-end pt-4 border-t border-white/5">
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className="flex items-center space-x-1.5 px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-violet text-white font-medium rounded-xl text-sm hover:brightness-110 shadow-lg shadow-brand-purple/15 disabled:opacity-30 disabled:hover:brightness-100 transition-all cursor-pointer"
              >
                <span>{currentQuestionIdx === quiz.length - 1 ? "Finish Quiz" : "Next Question"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Summary Score View */
          <div className="flex flex-col items-center justify-center text-center p-8 space-y-6">
            <div className="bg-brand-purple/10 p-5 rounded-full text-brand-purple shadow-xl shadow-brand-purple/10">
              <Award className="w-12 h-12" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h3>
              <p className="text-sm text-gray-400">
                You scored <span className="text-brand-purple font-semibold">{score}</span> out of {quiz.length} questions.
              </p>
            </div>

            {/* Score bar */}
            <div className="w-full max-w-xs">
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-violet rounded-full transition-all duration-700"
                  style={{ width: `${(score / quiz.length) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1.5 font-mono">{Math.round((score / quiz.length) * 100)}% correct</p>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-xl px-6 py-4 text-xs max-w-sm text-gray-400 leading-relaxed">
              {score === quiz.length ? (
                <span className="text-green-400 font-semibold">🏆 Flawless performance! You've masterfully visualized all concepts in this module.</span>
              ) : score >= quiz.length / 2 ? (
                <span>Great work! Review the theory and practice visualizer to achieve a perfect score next time.</span>
              ) : (
                <span className="text-red-400">Keep practicing! Visualizing code step-by-step is a skill. Try running the lesson examples in the editor.</span>
              )}
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={handleRestart}
                className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-white/5 bg-white/5 text-xs text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
