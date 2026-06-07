import { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code,
  HelpCircle,
  Layers,
  Play,
} from "lucide-react";
import Navbar from "./components/Navbar";
import LessonContent from "./components/LessonContent";
import CodeEditor from "./components/CodeEditor";
import Visualizer from "./components/Visualizer";
import QuizView from "./components/QuizView";
import PracticeView from "./components/PracticeView";
import CodeBlueprint from "./components/CodeBlueprint";
import { lessons } from "./data/lessonsData";
import { executeJS } from "./utils/interpreter";

const playgroundStarter = `// Welcome to JSPaper Sandbox!
let x = 10;
let y = 20;
let sum = x + y;
console.log("Sum is: " + sum);
`;

function getSavedProgress() {
  try {
    return JSON.parse(localStorage.getItem("jspaper_completed_lessons")) || [];
  } catch {
    return [];
  }
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem("jspaper_theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [mode, setMode] = useState("learn");
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [activeSection, setActiveSection] = useState("theory");
  const [editorCode, setEditorCode] = useState(
    lessons[0]?.examples?.[0]?.code || "// Write your code here"
  );
  const [playgroundCode, setPlaygroundCode] = useState(playgroundStarter);
  const [promptAnswers, setPromptAnswers] = useState([]);
  const [interpreterResult, setInterpreterResult] = useState({
    steps: [],
    success: true,
    error: null,
  });
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(getSavedProgress);
  const codingWorkspaceRef = useRef(null);

  const currentLesson = lessons[currentLessonIdx];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("jspaper_theme", theme);
  }, [theme]);

  const resetExecution = () => {
    setInterpreterResult({ steps: [], success: true, error: null });
    setCurrentStepIdx(0);
    setPromptAnswers([]);
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setEditorCode(
      nextMode === "playground"
        ? playgroundCode
        : currentLesson?.examples?.[0]?.code || "// Write your code here"
    );
    if (nextMode === "learn") setActiveSection("theory");
    resetExecution();
  };

  const handleLessonChange = (index) => {
    setCurrentLessonIdx(index);
    setActiveSection("theory");
    setEditorCode(
      lessons[index]?.examples?.[0]?.code || "// Write your code here"
    );
    resetExecution();
  };

  const handleEditorChange = (value) => {
    setEditorCode(value);
    if (mode === "playground") setPlaygroundCode(value);
  };

  const handleRunCode = (answers = []) => {
    setPromptAnswers(answers);
    const result = executeJS(editorCode, answers);
    setInterpreterResult(result);
    setCurrentStepIdx(0);
  };

  const handleTryCodeExample = (codeSnippet) => {
    setEditorCode(codeSnippet);
    setPromptAnswers([]);
    const result = executeJS(codeSnippet, []);
    setInterpreterResult(result);
    setCurrentStepIdx(0);

    requestAnimationFrame(() => {
      codingWorkspaceRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.setTimeout(() => {
        document.getElementById("javascript-editor")?.focus();
      }, 450);
    });
  };

  const handlePromptSubmit = (value) => {
    const updatedAnswers = [...promptAnswers, value];
    const result = executeJS(editorCode, updatedAnswers);
    setPromptAnswers(updatedAnswers);
    setInterpreterResult(result);
    setCurrentStepIdx((prev) =>
      Math.min(prev, Math.max(result.steps.length - 1, 0))
    );
  };

  const handleResetEditor = () => {
    const nextCode =
      mode === "playground"
        ? playgroundStarter
        : activeSection === "practice"
          ? currentLesson.practice?.[0]?.startingCode || ""
          : currentLesson.examples?.[0]?.code || "// Write your code here";

    setEditorCode(nextCode);
    if (mode === "playground") setPlaygroundCode(nextCode);
    setPromptAnswers([]);
    setInterpreterResult({ steps: [], success: true, error: null });
    setCurrentStepIdx(0);
  };

  const handleCompleteLesson = () => {
    if (completedLessons.includes(currentLesson.id)) return;
    const updated = [...completedLessons, currentLesson.id];
    setCompletedLessons(updated);
    localStorage.setItem("jspaper_completed_lessons", JSON.stringify(updated));
  };

  const handleGoToPractice = () => {
    setActiveSection("practice");
    const startingCode = currentLesson.practice?.[0]?.startingCode || "";
    setEditorCode(startingCode);
    setInterpreterResult(executeJS(startingCode, []));
    setCurrentStepIdx(0);
    setPromptAnswers([]);
  };

  const renderLearningContent = () => {
    if (activeSection === "quiz") {
      return (
        <QuizView
          quiz={currentLesson.quiz}
          onCompleteLesson={handleCompleteLesson}
          isLessonCompleted={completedLessons.includes(currentLesson.id)}
        />
      );
    }
    if (activeSection === "practice") {
      return (
        <PracticeView
          lesson={currentLesson}
          editorCode={editorCode}
          setEditorCode={setEditorCode}
          onCompleteLesson={handleCompleteLesson}
          isLessonCompleted={completedLessons.includes(currentLesson.id)}
        />
      );
    }
    return (
      <LessonContent
        lesson={currentLesson}
        onTryCode={handleTryCodeExample}
        onNextSection={handleGoToPractice}
      />
    );
  };

  const editorPanel = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-purple">
            Step 1
          </p>
          <h2 className="text-lg font-bold text-white">Write JavaScript</h2>
        </div>
        <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-[10px] font-semibold text-green-300">
          Local and ready
        </span>
      </div>
      <CodeEditor
        code={editorCode}
        onChange={handleEditorChange}
        onRun={() => handleRunCode([])}
        onReset={handleResetEditor}
        isRunning={false}
      />
      {interpreterResult.error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {interpreterResult.error}
        </div>
      )}
    </div>
  );

  const visualizerPanel = (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-purple">
          Step 2
        </p>
        <h2 className="text-lg font-bold text-white">
          Run and inspect each step
        </h2>
      </div>
      <div className="h-[460px]">
        <Visualizer
          steps={interpreterResult.steps}
          currentStepIndex={currentStepIdx}
          setCurrentStepIndex={setCurrentStepIdx}
          onPromptInput={handlePromptSubmit}
        />
      </div>
    </div>
  );

  return (
    <div className={`theme-${theme} min-h-screen bg-bg-dark font-sans text-gray-100`}>
      <Navbar
        lessons={lessons}
        mode={mode}
        setMode={handleModeChange}
        completedLessons={completedLessons}
        theme={theme}
        setTheme={setTheme}
      />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8">

        {/* ── LEARN MODE ─────────────────────────────────────────── */}
        {mode === "learn" ? (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">

            {/* Sidebar */}
            <aside className="w-full shrink-0 rounded-2xl border border-white/10 bg-[#121420]/60 p-4 lg:sticky lg:top-24 lg:w-[220px]">
              <div className="mb-3 flex items-center gap-2 border-b border-white/10 px-2 pb-3">
                <Layers className="h-4 w-4 text-brand-purple" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Course Path
                </span>
              </div>
              <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {lessons.map((lesson, index) => (
                  <button
                    type="button"
                    key={lesson.id}
                    onClick={() => handleLessonChange(index)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs transition ${
                      index === currentLessonIdx
                        ? "border-brand-purple/30 bg-brand-purple/15 font-semibold text-white"
                        : "border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{lesson.title}</span>
                    {completedLessons.includes(lesson.id) && (
                      <CheckCircle2 className="ml-2 h-4 w-4 shrink-0 text-brand-emerald" />
                    )}
                  </button>
                ))}
              </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 space-y-5">

              {/* Tab bar */}
              <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#121420]/60 p-2">
                {[
                  ["theory", BookOpen, "Learn Concepts"],
                  ["quiz", HelpCircle, "Take Quiz"],
                  ["practice", Award, "Practice"],
                ].map(([section, Icon, label]) => (
                  <button
                    type="button"
                    key={section}
                    onClick={() =>
                      section === "practice"
                        ? handleGoToPractice()
                        : setActiveSection(section)
                    }
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      activeSection === section
                        ? "bg-brand-purple text-white shadow-lg shadow-brand-purple/20"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </div>

              {/* Lesson content + workspace — side by side on xl+ */}
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">

                {/* Left: lesson reading panel */}
                <div className="overflow-y-auto rounded-2xl border border-white/10 bg-[#121420]/40 p-4 xl:max-h-[calc(100vh-180px)]">
                  {renderLearningContent()}
                </div>

                {/* Right: coding workspace */}
                <section
                  ref={codingWorkspaceRef}
                  id="coding-workspace"
                  className="scroll-mt-24 rounded-2xl border border-brand-purple/15 bg-[#0b0c12]/70 p-4"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-purple">
                        Interactive Workspace
                      </p>
                      <h2 className="text-base font-bold text-white">
                        Edit and visualize side by side
                      </h2>
                    </div>
                    <span className="text-xs text-gray-500">
                      Example buttons open this section
                    </span>
                  </div>

                  {/* Editor + Visualizer — stacked on laptop, side-by-side on 2xl */}
                  <div className="grid gap-4 2xl:grid-cols-2">
                    {editorPanel}
                    {visualizerPanel}
                  </div>

                  <details className="mt-4 rounded-xl border border-white/10 bg-white/[0.03]">
                    <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-gray-300">
                      Show code blueprint analysis
                    </summary>
                    <div className="h-[300px] border-t border-white/10 p-4">
                      <CodeBlueprint
                        codeText={editorCode}
                        steps={interpreterResult.steps}
                      />
                    </div>
                  </details>
                </section>
              </div>
            </main>
          </div>

        ) : (
          /* ── PLAYGROUND MODE ───────────────────────────────────── */
          <main className="space-y-6">
            <section className="rounded-2xl border border-brand-purple/20 bg-gradient-to-r from-brand-purple/10 to-transparent p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-brand-purple">
                    <Code className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Visual Sandbox
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-white">
                    Write code, run it, then move through each step
                  </h1>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-400">
                    Everything runs locally. Start with the sample, edit any
                    value, and press Run & Visualize.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-xs text-gray-300">
                  <Play className="h-4 w-4 text-brand-purple" />
                  Ctrl+Enter runs your code
                </div>
              </div>
            </section>

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="space-y-6">
                {editorPanel}
                <div className="h-[360px]">
                  <CodeBlueprint
                    codeText={editorCode}
                    steps={interpreterResult.steps}
                  />
                </div>
              </div>
              {visualizerPanel}
            </div>
          </main>
        )}
      </div>
    </div>
  );
}