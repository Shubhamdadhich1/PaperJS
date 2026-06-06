import { BookOpen, Code, Moon, Sun } from "lucide-react";

export default function Navbar({
  lessons,
  mode,
  setMode,
  completedLessons,
  theme,
  setTheme,
}) {
  const progressPercentage = lessons.length
    ? Math.round((completedLessons.length / lessons.length) * 100)
    : 0;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#090a0f]/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="flex items-center gap-3"
          onClick={() => setMode("learn")}
          aria-label="Open JSPaper course"
        >
          <div className="rounded-xl bg-gradient-to-tr from-brand-purple to-brand-violet p-2 text-white shadow-lg shadow-brand-purple/20">
            <Code className="h-5 w-5" />
          </div>
          <div className="text-left">
            <div className="text-lg font-bold tracking-tight text-white">
              JSPaper
            </div>
            <div className="text-[10px] text-gray-500">
              Visual JavaScript learning
            </div>
          </div>
        </button>

        <div className="order-3 flex w-full items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1 sm:order-none sm:w-auto">
          <button
            type="button"
            onClick={() => setMode("learn")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition sm:flex-none ${
              mode === "learn"
                ? "bg-[#202334] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Learn
          </button>
          <button
            type="button"
            onClick={() => setMode("playground")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition sm:flex-none ${
              mode === "playground"
                ? "bg-brand-purple text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Code className="h-4 w-4" />
            Visual Sandbox
          </button>
        </div>

        <div className="flex items-center gap-3">
          {mode === "learn" && (
            <div className="hidden min-w-28 text-right md:block">
              <div className="text-[10px] font-medium text-gray-500">
                Course progress
              </div>
              <div className="text-xs font-semibold text-white">
                {completedLessons.length} of {lessons.length} complete
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-violet transition-all"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="theme-toggle flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-gray-300 transition hover:bg-white/10 hover:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            <span className="text-xs font-semibold">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
