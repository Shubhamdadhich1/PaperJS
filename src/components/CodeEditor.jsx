import { useRef } from "react";
import { AlertTriangle, Play, RotateCcw } from "lucide-react";

export default function CodeEditor({ code, onChange, onRun, onReset, isRunning }) {
  const textareaRef = useRef(null);

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      onRun();
      return;
    }

    if (event.key !== "Tab") return;

    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const nextCode = `${code.slice(0, start)}  ${code.slice(end)}`;

    onChange(nextCode);
    requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.selectionStart = start + 2;
      textareaRef.current.selectionEnd = start + 2;
    });
  };

  return (
    <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e14] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#151722] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div>
            <div className="font-mono text-xs font-semibold text-white">main.js</div>
            <div className="text-[10px] text-gray-500">Editable JavaScript file</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-purple to-brand-violet px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-brand-purple/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {isRunning ? "Running..." : "Run & Visualize"}
          </button>
        </div>
      </div>

      <div className="relative flex-1">
        <label htmlFor="javascript-editor" className="sr-only">
          JavaScript code editor
        </label>
        <textarea
          ref={textareaRef}
          id="javascript-editor"
          value={code}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className="absolute inset-0 h-full w-full resize-none bg-[#0d0e14] p-5 font-mono text-sm leading-7 text-gray-100 caret-brand-purple outline-none selection:bg-brand-purple/30 placeholder:text-gray-600"
          placeholder={'// Write JavaScript here\nlet message = "Hello";\nconsole.log(message);'}
        />
      </div>

      <div className="flex items-center gap-2 border-t border-white/10 bg-[#11131c] px-4 py-2.5 font-mono text-[10px] text-gray-400">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-yellow-500" />
        <span>Local editor. Use Tab for indentation and Ctrl+Enter to run.</span>
      </div>
    </div>
  );
}
