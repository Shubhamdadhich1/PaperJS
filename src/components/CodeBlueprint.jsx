import React from "react";
import { Cpu, Database, Activity, Terminal, Lock, Hash } from "lucide-react";

export default function CodeBlueprint({ codeText = "", steps = [] }) {
  const finalStep = steps.length > 0 ? steps[steps.length - 1] : null;
  const variables = finalStep ? finalStep.variables || {} : {};
  const stdout = finalStep ? finalStep.stdout || [] : [];
  
  // Calculate stats
  const varKeys = Object.keys(variables);
  const totalVars = varKeys.length;
  
  let constantCount = 0;
  varKeys.forEach(key => {
    if (variables[key]?.isConst) constantCount++;
  });
  
  const letCount = totalVars - constantCount;

  // Scan code text for basic operators and actions
  const countMatches = (regex) => {
    const matches = codeText.match(regex);
    return matches ? matches.length : 0;
  };

  const reassignmentsCount = countMatches(/=/g) - totalVars; // total equals minus declarations
  const mathOpsCount = countMatches(/[\+\-\*\/%]/g);
  const promptCount = countMatches(/prompt\(/g);

  return (
    <div className="bg-[#121420]/30 border border-white/5 rounded-2xl p-5 text-left relative overflow-hidden flex flex-col h-full">
      {/* Background glow */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-brand-violet/10 rounded-full blur-2xl"></div>

      {/* Header */}
      <div className="flex items-center space-x-2 text-brand-purple mb-4">
        <Cpu className="w-5 h-5" />
        <span className="text-xs uppercase font-bold tracking-widest">Static Code Blueprint</span>
      </div>

      <p className="text-xs text-gray-400 mb-5 leading-relaxed">
        Real-time compiler analysis of your script. Learn how JavaScript structured your code in memory.
      </p>

      {/* Grid of Metrics */}
      <div className="grid grid-cols-2 gap-4 flex-1">
        
        {/* Memory variables card */}
        <div className="bg-[#0d0e14]/50 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-gray-400">
            <Database className="w-3.5 h-3.5 text-brand-blue" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Memory Blocks</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {totalVars} <span className="text-xs font-normal text-gray-500">allocated</span>
          </div>
          <div className="mt-1 text-[9px] text-gray-400 flex items-center space-x-2">
            <span>let: {letCount}</span>
            <span>•</span>
            <span className="flex items-center"><Lock className="w-2.5 h-2.5 mr-0.5 text-red-400" />const: {constantCount}</span>
          </div>
        </div>

        {/* Calculations / Operators Card */}
        <div className="bg-[#0d0e14]/50 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-gray-400">
            <Activity className="w-3.5 h-3.5 text-brand-violet" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Calculations</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {Math.max(0, mathOpsCount)} <span className="text-xs font-normal text-gray-500">operators</span>
          </div>
          <div className="mt-1 text-[9px] text-gray-400">
            Arithmetic operations performed
          </div>
        </div>

        {/* Reassignments Card */}
        <div className="bg-[#0d0e14]/50 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-gray-400">
            <Hash className="w-3.5 h-3.5 text-brand-orange" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Reassignments</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {Math.max(0, reassignmentsCount)} <span className="text-xs font-normal text-gray-500">mutations</span>
          </div>
          <div className="mt-1 text-[9px] text-gray-400">
            Value shifts in variables
          </div>
        </div>

        {/* Console logs card */}
        <div className="bg-[#0d0e14]/50 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-gray-400">
            <Terminal className="w-3.5 h-3.5 text-brand-emerald" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Logs Output</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {stdout.length} <span className="text-xs font-normal text-gray-500">streams</span>
          </div>
          <div className="mt-1 text-[9px] text-gray-400">
            console.log printed lines
          </div>
        </div>

      </div>

      {/* Program Summary footer */}
      <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-gray-400 flex justify-between items-center">
        <span>Prompts: {promptCount} calls</span>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple uppercase font-bold tracking-wider">
          Compiled OK
        </span>
      </div>
    </div>
  );
}
