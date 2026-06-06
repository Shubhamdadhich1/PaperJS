import React from "react";
import { Play, BookOpen, AlertCircle, ArrowRight } from "lucide-react";

export default function LessonContent({ lesson, onTryCode, onNextSection }) {
  
  // Custom lightweight parser to convert simple Markdown theory into beautiful JSX
  const renderTheoryHTML = (markdownText) => {
    if (!markdownText) return null;
    
    const lines = markdownText.split("\n");
    const elements = [];
    let insideCodeBlock = false;
    let codeLines = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Handle Code Blocks
      if (line.startsWith("```")) {
        if (insideCodeBlock) {
          insideCodeBlock = false;
          const codeString = codeLines.join("\n");
          const currentIdx = i; // capture index
          elements.push(
            <div key={`code-${currentIdx}`} className="my-5 rounded-xl overflow-hidden border border-white/10 bg-[#0d0e14]/90 text-left font-mono text-sm shadow-inner relative group">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5 text-[10px] text-gray-400 font-semibold tracking-wide uppercase select-none">
                <span>JavaScript Code Example</span>
                <button
                  type="button"
                  onClick={() => onTryCode(codeString)}
                  className="flex items-center space-x-1 text-brand-purple hover:text-brand-violet transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Try in Visualizer</span>
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-gray-200">
                <code>{codeString}</code>
              </pre>
            </div>
          );
          codeLines = [];
        } else {
          insideCodeBlock = true;
        }
        continue;
      }
      
      if (insideCodeBlock) {
        codeLines.push(line);
        continue;
      }
      
      // Render Headings
      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={`h1-${i}`} className="text-3xl font-extrabold tracking-tight text-white mt-8 mb-4 border-b border-white/5 pb-2">
            {line.substring(2)}
          </h1>
        );
        continue;
      }
      
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-xl font-bold tracking-tight text-white mt-6 mb-3">
            {line.substring(3)}
          </h2>
        );
        continue;
      }
      
      // Render Lists
      if (line.startsWith("* ")) {
        // Parse bold text **text** in bullets
        const parsedBullet = parseInlineStyles(line.substring(2));
        elements.push(
          <li key={`li-${i}`} className="ml-5 list-disc text-gray-300 mb-2 leading-relaxed text-sm">
            {parsedBullet}
          </li>
        );
        continue;
      }
      
      if (line.match(/^\d+\.\s/)) {
        const parsedItem = parseInlineStyles(line.replace(/^\d+\.\s/, ""));
        elements.push(
          <li key={`ol-${i}`} className="ml-5 list-decimal text-gray-300 mb-2 leading-relaxed text-sm">
            {parsedItem}
          </li>
        );
        continue;
      }
      
      // Render Paragraphs
      if (line.trim()) {
        const parsedParagraph = parseInlineStyles(line);
        elements.push(
          <p key={`p-${i}`} className="text-gray-300 mb-4 leading-relaxed text-sm">
            {parsedParagraph}
          </p>
        );
      }
    }
    
    return <div className="space-y-1">{elements}</div>;
  };

  // Safe inline style parser for **bold** and `code` tags
  const parseInlineStyles = (text) => {
    // Regex matches
    const parts = [];
    let remaining = text;
    
    while (remaining) {
      // Find bold or inline code
      const boldIdx = remaining.indexOf("**");
      const codeIdx = remaining.indexOf("`");
      
      if (boldIdx === -1 && codeIdx === -1) {
        parts.push(remaining);
        break;
      }
      
      // Determine which tag comes first
      if (codeIdx !== -1 && (boldIdx === -1 || codeIdx < boldIdx)) {
        // Handle inline code first
        if (codeIdx > 0) parts.push(remaining.substring(0, codeIdx));
        const endCodeIdx = remaining.indexOf("`", codeIdx + 1);
        if (endCodeIdx !== -1) {
          const codeVal = remaining.substring(codeIdx + 1, endCodeIdx);
          parts.push(
            <code key={remaining + codeIdx} className="bg-white/5 text-brand-purple border border-white/5 rounded px-1.5 py-0.5 font-mono text-xs font-medium">
              {codeVal}
            </code>
          );
          remaining = remaining.substring(endCodeIdx + 1);
        } else {
          parts.push(remaining.substring(codeIdx));
          break;
        }
      } else {
        // Handle bold text first
        if (boldIdx > 0) parts.push(remaining.substring(0, boldIdx));
        const endBoldIdx = remaining.indexOf("**", boldIdx + 2);
        if (endBoldIdx !== -1) {
          const boldVal = remaining.substring(boldIdx + 2, endBoldIdx);
          parts.push(
            <strong key={remaining + boldIdx} className="font-semibold text-white">
              {boldVal}
            </strong>
          );
          remaining = remaining.substring(endBoldIdx + 2);
        } else {
          parts.push(remaining.substring(boldIdx));
          break;
        }
      }
    }
    
    return parts;
  };

  return (
    <div className="flex flex-col h-full bg-[#121420]/30 border border-white/5 rounded-2xl p-6 overflow-y-auto">
      {/* Title block */}
      <div className="flex items-center space-x-2.5 mb-6 text-brand-purple">
        <BookOpen className="w-5 h-5" />
        <span className="text-xs uppercase font-bold tracking-widest">{lesson.category} Module</span>
      </div>
      
      {/* Theory section */}
      <div className="flex-1 text-left prose prose-invert select-text max-w-none">
        {renderTheoryHTML(lesson.theory)}
      </div>

      {/* Examples Quick List */}
      {lesson.examples && lesson.examples.length > 0 && (
        <div className="mt-8 border-t border-white/5 pt-6 text-left">
          <h3 className="text-base font-bold text-white mb-4">Examples to Visualize</h3>
          <div className="grid grid-cols-1 gap-4">
            {lesson.examples.map((ex, idx) => (
              <div 
                key={idx} 
                className="bg-white/5 border border-white/5 hover:border-white/10 rounded-xl p-4 transition-all duration-300 flex justify-between items-start space-x-4 group"
              >
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">{ex.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{ex.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onTryCode(ex.code)}
                  className="flex-shrink-0 bg-brand-purple/10 group-hover:bg-brand-purple text-brand-purple group-hover:text-white p-2 rounded-lg transition-all"
                  title="Load into Editor"
                >
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-end">
        <button
          onClick={onNextSection}
          className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-violet text-white font-medium rounded-xl text-sm hover:brightness-110 shadow-lg shadow-brand-purple/15 transition-all cursor-pointer"
        >
          <span>Go to Practice</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
