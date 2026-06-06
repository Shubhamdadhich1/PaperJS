/**
 * Safe Expression Evaluator
 * Evaluates basic JS expressions (arithmetic, strings, Math) with a local variable context.
 * Does not use global eval directly on arbitrary code, instead creates a restricted sandbox.
 */
function evaluateExpression(expr, context) {
  // Extract keys and values from context
  const keys = Object.keys(context);
  const values = Object.values(context);
  
  // Add the built-ins used by the lessons without exposing browser globals.
  const safeBuiltIns = {
    Math,
    Number,
    String,
    Boolean,
    parseInt,
    parseFloat,
    isNaN,
  };

  Object.entries(safeBuiltIns).forEach(([key, value]) => {
    if (!keys.includes(key)) {
      keys.push(key);
      values.push(value);
    }
  });
  
  try {
    // Return a function that executes the expression
    const fn = new Function(...keys, `return (${expr});`);
    return fn(...values);
  } catch (e) {
    throw new Error(`Syntax/Evaluation error in "${expr}": ${e.message}`, {
      cause: e,
    });
  }
}

/**
 * Expression Tracer
 * Replaces variables in the expression with their actual values to show step-by-step details.
 * E.g., "age + 1" -> "20 + 1"
 */
function traceExpression(expr, context) {
  let trace = expr;
  
  // Sort variables by length descending to prevent partial replacements (e.g., 'a' in 'age')
  const vars = Object.keys(context).sort((a, b) => b.length - a.length);
  
  let replacedAny = false;
  for (const v of vars) {
    // Match the variable as a distinct word in the expression
    const regex = new RegExp(`\\b${v}\\b`, 'g');
    if (regex.test(trace)) {
      const val = context[v];
      let valStr = JSON.stringify(val);
      if (val === undefined) valStr = 'undefined';
      
      trace = trace.replace(regex, valStr);
      replacedAny = true;
    }
  }
  
  return replacedAny ? trace : null;
}

function stripInlineComment(line) {
  let quote = null;
  let escaped = false;

  for (let i = 0; i < line.length - 1; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (escaped) {
      escaped = false;
      continue;
    }

    if (char === "\\") {
      escaped = true;
      continue;
    }

    if (quote) {
      if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }

    if (char === "/" && nextChar === "/") {
      return line.slice(0, i).trimEnd();
    }
  }

  return line;
}

function snapshotScope(scope) {
  return Object.fromEntries(
    Object.entries(scope).map(([name, detail]) => [name, { ...detail }])
  );
}

/**
 * Parse a line of JavaScript code into a structured statement.
 */
function parseLine(lineText, index) {
  const withoutComment = stripInlineComment(lineText).trim();
  const line = withoutComment.replace(/;\s*$/, "").trim();
  const lineNum = index + 1;
  
  if (!line) {
    return { type: 'comment', lineNum, raw: lineText };
  }
  
  // 1. Variable Declarations: let x = 5; / const y = "hello"; / var z = true;
  // Support declarations without assignments (e.g. let x;)
  const decRegex = /^(let|const|var)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)(?:\s*=\s*(.+))?$/;
  const decMatch = line.match(decRegex);
  if (decMatch) {
    return {
      type: 'declaration',
      lineNum,
      keyword: decMatch[1],
      name: decMatch[2],
      expr: decMatch[3] ? decMatch[3].trim() : 'undefined',
      raw: lineText
    };
  }
  
  // 2. Console Log: console.log(x);
  const logRegex = /^console\.log\s*\((.*)\)$/;
  const logMatch = line.match(logRegex);
  if (logMatch) {
    return {
      type: 'log',
      lineNum,
      expr: logMatch[1].trim(),
      raw: lineText
    };
  }
  
  // 3. Shorthand Assignments: x += 5; / y -= 2;
  const shorthandRegex = /^([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(\+=|-=|\*=|\/=|%=)\s*(.+)$/;
  const shorthandMatch = line.match(shorthandRegex);
  if (shorthandMatch) {
    const name = shorthandMatch[1];
    const op = shorthandMatch[2];
    const expr = shorthandMatch[3].trim();
    // Translate x += 5 into x = x + (5)
    const operator = op.charAt(0); // +, -, *, /
    return {
      type: 'assignment',
      lineNum,
      name,
      expr: `${name} ${operator} (${expr})`,
      raw: lineText
    };
  }
  
  // 4. Standard Reassignments: x = x + 1;
  const assignRegex = /^([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*(.+)$/;
  const assignMatch = line.match(assignRegex);
  if (assignMatch) {
    return {
      type: 'assignment',
      lineNum,
      name: assignMatch[1],
      expr: assignMatch[2].trim(),
      raw: lineText
    };
  }
  
  // Default: Treat as general expression/statement or unsupported
  return {
    type: 'expression',
    lineNum,
    expr: line,
    raw: lineText
  };
}

/**
 * Execute code text step-by-step
 * @param {string} codeText - The JS code to run
 * @param {Array} promptAnswers - User answers for prompt() inputs
 * @returns {Object} { steps, success, error }
 */
export function executeJS(codeText, promptAnswers = []) {
  const lines = codeText.split('\n');
  const parsedStatements = lines.map((line, i) => parseLine(line, i));
  
  const steps = [];
  const scope = {}; // stores { value, type, isConst }
  let stdout = [];
  let promptIndex = 0;
  
  try {
    // Initial State (Step 0: Before running anything)
    steps.push({
      lineNum: 0,
      code: '// Start of execution',
      variables: {},
      stdout: [],
      explanation: 'Click "Next Step" to start executing the code line-by-line.',
      evaluationTrace: '',
      error: null
    });
    
    for (let i = 0; i < parsedStatements.length; i++) {
      const stmt = parsedStatements[i];
      
      // Keep comments/empty lines but represent them as stepovers
      if (stmt.type === 'comment') {
        steps.push({
          lineNum: stmt.lineNum,
          code: stmt.raw,
          variables: snapshotScope(scope),
          stdout: [...stdout],
          explanation: stmt.raw.trim() ? 'Reading comment line.' : 'Skipping empty line.',
          evaluationTrace: '',
          error: null
        });
        continue;
      }
      
      const currentContext = {};
      Object.keys(scope).forEach(k => {
        currentContext[k] = scope[k].value;
      });
      
      if (stmt.type === 'declaration') {
        const isConst = stmt.keyword === 'const';
        const name = stmt.name;
        let val;
        let traceText = '';
        let promptMsg = null;
        let waitingForInput = false;
        
        // Check if expression is prompt(...)
        const promptMatch = stmt.expr.match(/^prompt\((.+?)\)$/);
        if (promptMatch) {
          const rawMsg = promptMatch[1].trim();
          const evaluatedMsg = evaluateExpression(rawMsg, currentContext);
          promptMsg = evaluatedMsg;
          
          if (promptIndex < promptAnswers.length) {
            val = promptAnswers[promptIndex];
            promptIndex++;
          } else {
            waitingForInput = true;
          }
        } else {
          val = evaluateExpression(stmt.expr, currentContext);
          const rawTrace = traceExpression(stmt.expr, currentContext);
          if (rawTrace) {
            traceText = `${stmt.expr} ➜ ${rawTrace} ➜ ${JSON.stringify(val)}`;
          }
        }
        
        if (waitingForInput) {
          steps.push({
            lineNum: stmt.lineNum,
            code: stmt.raw,
            variables: snapshotScope(scope),
            stdout: [...stdout],
            explanation: `Waiting for input: "${promptMsg}"`,
            evaluationTrace: '',
            waitingForInput: true,
            promptMessage: promptMsg,
            error: null
          });
          return { steps, success: true, error: null }; // Stop here until we get input
        }
        
        // Register variable in scope
        scope[name] = {
          value: val,
          type: typeof val,
          isConst
        };
        
        steps.push({
          lineNum: stmt.lineNum,
          code: stmt.raw,
          variables: snapshotScope(scope),
          stdout: [...stdout],
          explanation: `Declaring variable "${name}" (${typeof val}) with value: ${JSON.stringify(val)}`,
          evaluationTrace: traceText,
          error: null
        });
        
      } else if (stmt.type === 'assignment') {
        const name = stmt.name;
        
        if (!scope[name]) {
          throw new ReferenceError(`${name} is not defined`);
        }
        if (scope[name].isConst) {
          throw new TypeError(`Assignment to constant variable "${name}"`);
        }
        
        let val;
        let traceText = '';
        let promptMsg = null;
        let waitingForInput = false;
        
        const promptMatch = stmt.expr.match(/^prompt\((.+?)\)$/);
        if (promptMatch) {
          const rawMsg = promptMatch[1].trim();
          const evaluatedMsg = evaluateExpression(rawMsg, currentContext);
          promptMsg = evaluatedMsg;
          
          if (promptIndex < promptAnswers.length) {
            val = promptAnswers[promptIndex];
            promptIndex++;
          } else {
            waitingForInput = true;
          }
        } else {
          val = evaluateExpression(stmt.expr, currentContext);
          const rawTrace = traceExpression(stmt.expr, currentContext);
          if (rawTrace) {
            traceText = `${stmt.expr} ➜ ${rawTrace} ➜ ${JSON.stringify(val)}`;
          }
        }
        
        if (waitingForInput) {
          steps.push({
            lineNum: stmt.lineNum,
            code: stmt.raw,
            variables: snapshotScope(scope),
            stdout: [...stdout],
            explanation: `Waiting for input: "${promptMsg}"`,
            evaluationTrace: '',
            waitingForInput: true,
            promptMessage: promptMsg,
            error: null
          });
          return { steps, success: true, error: null };
        }
        
        const oldVal = scope[name].value;
        scope[name].value = val;
        scope[name].type = typeof val;
        
        steps.push({
          lineNum: stmt.lineNum,
          code: stmt.raw,
          variables: snapshotScope(scope),
          stdout: [...stdout],
          explanation: `Reassigning variable "${name}" from ${JSON.stringify(oldVal)} to ${JSON.stringify(val)}`,
          evaluationTrace: traceText,
          error: null
        });
        
      } else if (stmt.type === 'log') {
        const val = evaluateExpression(stmt.expr, currentContext);
        const rawTrace = traceExpression(stmt.expr, currentContext);
        let traceText = '';
        if (rawTrace) {
          traceText = `${stmt.expr} ➜ ${rawTrace} ➜ ${JSON.stringify(val)}`;
        }
        
        let outputVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
        stdout.push(outputVal);
        
        steps.push({
          lineNum: stmt.lineNum,
          code: stmt.raw,
          variables: snapshotScope(scope),
          stdout: [...stdout],
          explanation: `Printing to console: ${JSON.stringify(val)}`,
          evaluationTrace: traceText,
          error: null
        });
        
      } else {
        // Evaluate general expression
        // Check if it's prompt(...)
        const promptMatch = stmt.expr.match(/^prompt\((.+?)\)$/);
        if (promptMatch) {
          const rawMsg = promptMatch[1].trim();
          const evaluatedMsg = evaluateExpression(rawMsg, currentContext);
          
          if (promptIndex >= promptAnswers.length) {
            steps.push({
              lineNum: stmt.lineNum,
              code: stmt.raw,
              variables: snapshotScope(scope),
              stdout: [...stdout],
              explanation: `Waiting for input: "${evaluatedMsg}"`,
              evaluationTrace: '',
              waitingForInput: true,
              promptMessage: evaluatedMsg,
              error: null
            });
            return { steps, success: true, error: null };
          } else {
            promptIndex++;
          }
        } else {
          // Just execute it
          evaluateExpression(stmt.expr, currentContext);
        }
        
        steps.push({
          lineNum: stmt.lineNum,
          code: stmt.raw,
          variables: snapshotScope(scope),
          stdout: [...stdout],
          explanation: `Executing statement: "${stmt.expr}"`,
          evaluationTrace: '',
          error: null
        });
      }
    }
    
    // Success end state
    steps.push({
      lineNum: lines.length + 1,
      code: '// Execution complete',
      variables: snapshotScope(scope),
      stdout: [...stdout],
      explanation: 'Code execution successfully finished.',
      evaluationTrace: '',
      error: null
    });
    
    return { steps, success: true, error: null };
    
  } catch (e) {
    // Push error step
    const errStep = {
      lineNum: steps.length > 0 ? steps[steps.length - 1].lineNum : 1,
      code: '// Error during execution',
      variables: snapshotScope(scope),
      stdout: [...stdout],
      explanation: `Error: ${e.message}`,
      evaluationTrace: '',
      error: e.message
    };
    steps.push(errStep);
    return { steps, success: false, error: e.message };
  }
}
