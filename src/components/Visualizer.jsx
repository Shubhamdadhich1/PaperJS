import { useState, useEffect, useRef } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Database, Terminal, ArrowRight, HelpCircle } from "lucide-react";

export default function Visualizer({
  steps = [],
  currentStepIndex = 0,
  setCurrentStepIndex,
  onPromptInput,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(1500); // ms per step
  const [promptValue, setPromptValue] = useState("");
  const playIntervalRef = useRef(null);

  const currentStep = steps[currentStepIndex] || {};
  const totalSteps = steps.length;

  // Cleanup player on unmount
  useEffect(() => {
    return () => {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, []);

  // Handle auto playback
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev < totalSteps - 1) {
            // Check if next step needs input
            const nextStep = steps[prev + 1];
            if (nextStep && nextStep.waitingForInput) {
              setIsPlaying(false);
              return prev + 1;
            }
            return prev + 1;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, playSpeed);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
        playIntervalRef.current = null;
      }
    }

    return () => {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, [isPlaying, totalSteps, playSpeed, steps, setCurrentStepIndex]);

  const handlePrev = () => {
    setIsPlaying(false);
    if (currentStepIndex > 0) setCurrentStepIndex(currentStepIndex - 1);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const handlePromptSubmit = (e) => {
    e.preventDefault();
    if (!promptValue.trim()) return;
    onPromptInput(promptValue);
    setPromptValue("");
  };

  // Detect which variables changed in this step compared to previous step
  const getChangedVariables = () => {
    if (currentStepIndex === 0) return [];
    const prevStep = steps[currentStepIndex - 1];
    if (!prevStep || !prevStep.variables) return [];
    
    const changed = [];
    const currVars = currentStep.variables || {};
    const prevVars = prevStep.variables || {};

    Object.keys(currVars).forEach((key) => {
      if (
        !Object.prototype.hasOwnProperty.call(prevVars, key) ||
        prevVars[key].value !== currVars[key].value
      ) {
        changed.push(key);
      }
    });

    return changed;
  };

  const changedVariables = getChangedVariables();

  return (
    <div className="flex h-full flex-col space-y-4 overflow-y-auto rounded-2xl border border-white/5 bg-[#121420]/30 p-4">
      
      {/* Visualizer Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5 text-brand-purple">
          <Database className="w-5 h-5" />
          <span className="text-xs uppercase font-bold tracking-widest">Visual Execution Panel</span>
        </div>
        
        <div className="text-xs text-gray-400 font-mono">
          Step <span className="text-white font-semibold">{currentStepIndex}</span> / {totalSteps ? totalSteps - 1 : 0}
        </div>
      </div>

      {totalSteps === 0 && (
        <div className="rounded-xl border border-dashed border-brand-purple/30 bg-brand-purple/5 p-6 text-center">
          <Play className="mx-auto mb-3 h-7 w-7 text-brand-purple" />
          <h3 className="text-sm font-semibold text-white">
            Your visualization will appear here
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-400">
            Write code in main.js, then press Run &amp; Visualize.
          </p>
        </div>
      )}

      {/* Control Buttons Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/5 bg-white/2 p-3 md:flex-row md:items-center">
        {/* Playback controls */}
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={handleReset}
            disabled={totalSteps === 0 || currentStepIndex === 0}
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-all cursor-pointer"
            title="Reset steps"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          
          <button
            onClick={handlePrev}
            disabled={totalSteps === 0 || currentStepIndex === 0}
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-all cursor-pointer"
            title="Previous step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={totalSteps === 0 || currentStepIndex === totalSteps - 1 || currentStep.waitingForInput}
            className="px-4 py-2 rounded-lg bg-brand-purple hover:bg-brand-violet text-white font-medium flex items-center space-x-1.5 transition-all disabled:opacity-30 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                <span className="text-xs">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span className="text-xs">Auto Play</span>
              </>
            )}
          </button>
          
          <button
            onClick={handleNext}
            disabled={totalSteps === 0 || currentStepIndex === totalSteps - 1 || currentStep.waitingForInput}
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-all cursor-pointer"
            title="Next step"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Timeline Slider */}
        <div className="flex-1 flex items-center space-x-3 px-2">
          <span className="text-[10px] text-gray-400 font-mono">0</span>
          <input
            type="range"
            min="0"
            max={totalSteps > 0 ? totalSteps - 1 : 0}
            value={currentStepIndex}
            onChange={(e) => {
              setIsPlaying(false);
              setCurrentStepIndex(Number(e.target.value));
            }}
            disabled={totalSteps === 0}
            className="flex-1 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-purple focus:outline-none"
          />
          <span className="text-[10px] text-gray-400 font-mono">
            {totalSteps ? totalSteps - 1 : 0}
          </span>
        </div>

        {/* Speed select */}
        <div className="flex items-center space-x-2">
          <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Speed</label>
          <select
            value={playSpeed}
            onChange={(e) => setPlaySpeed(Number(e.target.value))}
            className="bg-[#090a0f] border border-white/5 rounded-lg px-2 py-1 text-xs text-gray-300 focus:outline-none"
          >
            <option value="2500">Slow</option>
            <option value="1500">Normal</option>
            <option value="800">Fast</option>
          </select>
        </div>
      </div>

      {/* Explanation Box */}
      <div className="relative overflow-hidden rounded-xl border border-white/5 bg-[#121420]/80 p-4 text-left">
        {/* Glow effect */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-purple/10 rounded-full blur-2xl"></div>
        
        <h4 className="text-xs uppercase font-bold tracking-widest text-brand-purple mb-2">Step Action Explanation</h4>

        {currentStep.code && (
          <div className="mb-3 overflow-x-auto rounded-lg border border-white/10 bg-[#090a0f] px-3 py-2 font-mono text-xs text-violet-200">
            {currentStep.code}
          </div>
        )}
        
        <p className="text-sm text-gray-200 leading-relaxed font-medium">
          {currentStep.explanation || "No execution active. Load an example and click 'Visualize Code' to start."}
        </p>

        {/* Expression Evaluation Trace */}
        {currentStep.evaluationTrace && (
          <div className="mt-3.5 pt-3 border-t border-white/5">
            <div className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-1.5">Expression Breakdown</div>
            <div className="inline-block bg-[#0d0e14] border border-white/5 rounded-lg px-3 py-1.5 font-mono text-xs text-brand-violet">
              {currentStep.evaluationTrace}
            </div>
          </div>
        )}
      </div>

      {/* Grid: Scope and Console */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        
        {/* Variables Stack Inspector */}
        <div className="flex h-[220px] flex-col rounded-xl border border-white/5 bg-white/2 p-4">
          <div className="flex items-center space-x-2 text-gray-400 mb-4 flex-shrink-0">
            <Database className="w-4 h-4 text-brand-purple" />
            <span className="text-xs uppercase font-bold tracking-wider">Environment Scope (Memory)</span>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-3">
            {currentStep.variables && Object.keys(currentStep.variables).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(currentStep.variables).map(([name, detail]) => {
                  const hasChanged = changedVariables.includes(name);
                  return (
                    <div
                      key={name}
                      className={`bg-[#0d0e14]/80 border rounded-xl p-3 text-left transition-all duration-300 relative ${
                        hasChanged
                          ? "border-brand-purple pulse-border-active glow-purple bg-brand-purple/5"
                          : "border-white/5 hover:border-white/10"
                      }`}
                    >
                      {/* Name & Keyword declaration type */}
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-sm font-semibold text-white">
                          {name}
                        </span>
                        <span className={`text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${
                          detail.isConst
                            ? "bg-red-500/10 text-red-400 border border-red-500/10"
                            : "bg-blue-500/10 text-blue-400 border border-blue-500/10"
                        }`}>
                          {detail.isConst ? "const" : "let"}
                        </span>
                      </div>

                      {/* Value Display */}
                      <div className="font-mono text-base font-bold text-brand-violet truncate">
                        {typeof detail.value === "string" ? `"${detail.value}"` : String(detail.value)}
                      </div>

                      {/* Data Type Indicator */}
                      <div className="mt-1 text-[10px] text-gray-500 font-mono capitalize">
                        type: {detail.type}
                      </div>

                      {/* Changed indicator dot */}
                      {hasChanged && (
                        <span className="absolute top-2 right-2 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-purple opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple"></span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-2">
                <Database className="w-8 h-8 opacity-20" />
                <p className="text-xs font-mono">Scope is empty (No active variables)</p>
              </div>
            )}
          </div>
        </div>

        {/* Stdout Console Inspector */}
        <div className="flex h-[220px] flex-col rounded-xl border border-white/5 bg-white/2 p-4">
          <div className="flex items-center space-x-2 text-gray-400 mb-4 flex-shrink-0">
            <Terminal className="w-4 h-4 text-brand-purple" />
            <span className="text-xs uppercase font-bold tracking-wider">Console Output (stdout)</span>
          </div>

          <div className="flex-1 bg-[#0d0e14] rounded-xl p-4 font-mono text-xs text-left overflow-y-auto flex flex-col justify-start border border-white/5 space-y-2 select-text">
            {currentStep.stdout && currentStep.stdout.length > 0 ? (
              currentStep.stdout.map((line, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-gray-300">
                  <span className="text-brand-purple select-none font-semibold">➜</span>
                  <span className="break-all whitespace-pre-wrap">{line}</span>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-2">
                <Terminal className="w-8 h-8 opacity-20" />
                <p className="text-xs">No console logs generated yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prompt Dialog Box Overlay */}
      {currentStep.waitingForInput && (
        <div className="bg-[#1e1f29] border border-brand-purple/30 rounded-xl p-5 text-left glow-purple animate-pulse border-brand-purple">
          <div className="flex items-center space-x-2 text-brand-purple mb-2">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wider">Input Request</span>
          </div>
          
          <p className="text-sm text-gray-200 mb-4">
            The code has triggered a prompt asking: <span className="font-semibold text-white">"{currentStep.promptMessage}"</span>
          </p>
          
          <form onSubmit={handlePromptSubmit} className="flex items-center space-x-3">
            <input
              type="text"
              value={promptValue}
              onChange={(e) => setPromptValue(e.target.value)}
              placeholder="Type your answer here..."
              className="flex-1 bg-[#090a0f] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple"
              autoFocus
            />
            <button
              type="submit"
              className="bg-brand-purple hover:bg-brand-violet text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-1 shadow-lg shadow-brand-purple/20 transition-all cursor-pointer"
            >
              <span>Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
