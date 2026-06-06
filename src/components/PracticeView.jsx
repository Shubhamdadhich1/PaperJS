import React, { useState, useEffect, useRef } from "react";
import { Award, Check, Play, AlertCircle, Loader2, Sparkles, ChevronRight } from "lucide-react";
import { executeJS } from "../utils/interpreter";

export default function PracticeView({
  lesson,
  editorCode,
  setEditorCode,
  onCompleteLesson,
  isLessonCompleted,
}) {
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const [verifyStatus, setVerifyStatus] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const textareaRef = useRef(null);

  const challenges = lesson.practice || [];
  const challenge = challenges[currentChallengeIdx];

  // Load starting code when switching challenges or when lesson changes
  useEffect(() => {
    if (challenge) {
      setEditorCode(challenge.startingCode);
      setVerifyStatus(null);
    }
  }, [currentChallengeIdx, lesson.id]);

  // Sync practice code to parent editor
  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setEditorCode(newCode);
  };

  const handleChallengeChange = (idx) => {
    setCurrentChallengeIdx(idx);
  };

  const handleRunVerify = () => {
    if (!challenge) return;
    setIsVerifying(true);
    setVerifyStatus(null);

    setTimeout(() => {
      try {
        // Run code through interpreter using local practiceCode state
        const mockAnswers = ["TestUser", "25", "100", "blue", "apple", "jump"];
        const result = executeJS(editorCode, mockAnswers);

        if (result.error) {
          setVerifyStatus({
            success: false,
            message: `Syntax/Runtime Error: ${result.error}. Double check your spelling and syntax.`
          });
          setIsVerifying(false);
          return;
        }

        // Get final environment state
        const lastStep = result.steps[result.steps.length - 1];
        const finalVariables = lastStep ? (lastStep.variables || {}) : {};
        const finalStdout = lastStep ? (lastStep.stdout || []) : [];

        // Run validation function
        if (challenge.verify) {
          const verification = challenge.verify(finalStdout, finalVariables);
          if (verification.passed) {
            setVerifyStatus({ success: true, message: verification.message });
            
            // If they pass the Hard level, mark the whole lesson as completed
            if (currentChallengeIdx === challenges.length - 1) {
              onCompleteLesson();
            }
          } else {
            setVerifyStatus({ success: false, message: verification.message });
          }
        } else {
          setVerifyStatus({ success: true, message: "Code runs successfully without errors!" });
        }
      } catch (e) {
        setVerifyStatus({ success: false, message: `Verification failed: ${e.message}` });
      } finally {
        setIsVerifying(false);
      }
    }, 600);
  };

  // Handle tab key in textarea
  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = editorCode.substring(0, start) + "  " + editorCode.substring(end);
      setEditorCode(newCode);
      // Restore cursor position after state update
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  if (challenges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 py-10">
        <AlertCircle className="w-10 h-10 opacity-20 mb-2" />
        <p className="text-sm font-mono">No practice challenges available.</p>
      </div>
    );
  }

  const difficultyColors = {
    easy: "text-green-400 bg-green-500/10 border-green-500/20",
    medium: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    hard: "text-red-400 bg-red-500/10 border-red-500/20"
  };

  return (
    <div className="flex flex-col h-full bg-[#121420]/30 border border-white/5 rounded-2xl overflow-hidden">
      
      {/* Header with exercise switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 px-6 py-4 gap-3">
        <div className="flex items-center space-x-2 text-brand-purple">
          <Award className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-wider">Practice Challenges</span>
        </div>

        {/* Difficulty switcher tabs */}
        <div className="flex items-center space-x-1.5 bg-white/5 p-1 rounded-xl border border-white/5">
          {challenges.map((ch, idx) => (
            <button
              key={idx}
              onClick={() => handleChallengeChange(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentChallengeIdx === idx
                  ? "bg-[#121420] text-brand-purple shadow-sm border border-brand-purple/20"
                  : "text-gray-400 hover:text-gray-200 border border-transparent"
              }`}
            >
              {ch.difficulty}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* Challenge Description Card */}
        <div className="text-left bg-[#0d0e14]/40 border border-white/5 rounded-xl p-5 select-text relative">
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-brand-purple/5 rounded-full blur-2xl"></div>
          <h3 className="text-sm font-bold text-white mb-2 flex items-center space-x-2">
            <span>{challenge.title}</span>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${difficultyColors[challenge.difficulty] || "text-brand-purple bg-brand-purple/10"}`}>
              {challenge.difficulty}
            </span>
          </h3>
          
          {/* Render description */}
          <div className="text-xs text-gray-300 space-y-1.5 leading-relaxed">
            {challenge.description.split("\n").map((line, i) => {
              const trimmed = line.trim();
              if (!trimmed) return null;
              if (/^\d+\./.test(trimmed)) {
                return (
                  <div key={i} className="flex items-start space-x-2 ml-1">
                    <ChevronRight className="w-3 h-3 text-brand-purple mt-0.5 flex-shrink-0" />
                    <span>{trimmed.replace(/^\d+\.\s*/, "")}</span>
                  </div>
                );
              }
              return <p key={i}>{trimmed}</p>;
            })}
          </div>
        </div>

        {/* Built-in code editor for practice */}
        <div className="bg-[#0d0e14] border border-white/5 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-white/2 border-b border-white/5">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
              </div>
              <span className="text-[10px] font-mono text-gray-500 pl-1">solution.js</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Write your solution below</span>
          </div>
          <textarea
            ref={textareaRef}
            value={editorCode}
            onChange={handleCodeChange}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="w-full bg-transparent text-gray-200 text-sm font-mono p-4 outline-none resize-none leading-relaxed placeholder:text-gray-600"
            style={{ minHeight: "140px", tabSize: 2 }}
            placeholder="// Write your solution here..."
          />
        </div>

        {/* Hint box */}
        <div className="bg-[#121420]/80 border border-white/5 rounded-xl p-4 text-left flex items-start space-x-3">
          <Sparkles className="w-4 h-4 text-brand-purple mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-white mb-0.5">Tip</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Write your solution in the editor above, then click <strong>"Run Verification Tests"</strong> to check your answer. You can also use the main editor's <strong>"Visualize Code"</strong> to step through your logic.
            </p>
          </div>
        </div>

        {/* Submit / Verify button */}
        <button
          onClick={handleRunVerify}
          disabled={isVerifying}
          className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-brand-purple to-brand-violet hover:brightness-110 text-white font-semibold rounded-xl text-sm shadow-lg shadow-brand-purple/20 disabled:opacity-50 transition-all cursor-pointer"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying Code...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Run Verification Tests</span>
            </>
          )}
        </button>

        {/* Results alert banner */}
        {verifyStatus && (
          <div className={`p-4 border rounded-xl text-left text-xs leading-relaxed ${
            verifyStatus.success 
              ? "bg-green-500/5 border-green-500/20 text-green-300" 
              : "bg-red-500/5 border-red-500/20 text-red-300"
          }`}>
            <div className="font-bold text-sm mb-1.5 flex items-center space-x-1.5">
              {verifyStatus.success ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Test Passed!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4" />
                  <span>Test Failed</span>
                </>
              )}
            </div>
            <p className="text-gray-300 font-normal">
              {verifyStatus.message}
            </p>
            {verifyStatus.success && currentChallengeIdx < challenges.length - 1 && (
              <button
                onClick={() => handleChallengeChange(currentChallengeIdx + 1)}
                className="mt-3 bg-green-500/20 hover:bg-green-500/30 text-green-400 px-3.5 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer"
              >
                Unlock Next Level →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
