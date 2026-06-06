export const lessons = [
  {
    id: "variables",
    title: "1. Variables & Reassignment",
    category: "Basics",
    description: "Learn how JavaScript stores data in memory containers and how values can change over time.",
    theory: `
# What is a Variable?
A **variable** is a named container used to store data in computer memory. Think of it like a labeled box where you can put values (like numbers or words) and look inside or replace them later.

## Declaring Variables
In modern JavaScript, we have three main ways to declare variables:
* **\`let\`**: Creates a variable whose value **can** be changed (reassigned) later.
* **\`const\`**: Creates a variable whose value **cannot** be changed. It remains constant.
* **\`var\`**: An older way to declare variables (mostly avoided in modern JS due to scoping quirks).

## Declaring vs. Initializing
1. **Declaration**: Creating the box and giving it a name.
   \`let score;\`
2. **Initialization**: Putting a value in the box for the first time.
   \`score = 100;\`
3. **Combination**: Declaring and initializing in one line.
   \`let score = 100;\`

## Variable Reassignment
When using \`let\`, we can change the variable's value later without using the \`let\` keyword again:
\`\`\`javascript
let age = 20; // box 'age' now has 20
age = 21;     // we threw away 20 and put 21 inside
\`\`\`
    `,
    examples: [
      {
        title: "Basic Reassignment",
        code: `let age = 20;\nage = age + 1;\nconsole.log(age);`,
        description: "See how the variable 'age' is created with 20, read in the second line to add 1, and updated to 21."
      },
      {
        title: "Constants vs. Variables",
        code: `const name = "Alex";\nlet score = 10;\nscore = 15;\nconsole.log(score);\n// Try changing name: name = "Bob" (will throw an error!)`,
        description: "Observe how variables declared with 'let' can be modified, while 'const' values remain locked in memory."
      }
    ],
    quiz: [
      {
        question: "Which keyword should you use to declare a variable that will be reassigned later?",
        options: ["const", "let", "static", "fixed"],
        correctAnswer: 1,
        explanation: "The 'let' keyword allows variable reassignment, whereas 'const' locks the variable's value and throws an error upon reassignment."
      },
      {
        question: "What is the value of 'x' after executing: let x = 5; x = 10;",
        options: ["5", "15", "10", "Error"],
        correctAnswer: 2,
        explanation: "The variable 'x' is initialized to 5. Then it is reassigned to 10, replacing the old value of 5."
      },
      {
        question: "What happens if you try to reassign a variable declared with 'const'?",
        options: [
          "It updates successfully",
          "It is ignored",
          "It throws a TypeError",
          "It creates a new variable"
        ],
        correctAnswer: 2,
        explanation: "Constant variables are read-only. Reassigning a 'const' variable will throw a TypeError in JavaScript."
      }
    ],
    practice: [
      {
        id: "var_practice_1",
        title: "Level Up Your Score",
        description: "Declare a variable named `score` using `let` and set its initial value to `10`. On the next line, reassign it by adding `5` to it. Finally, output `score` to the console.",
        startingCode: `// 1. Declare score below using let\n\n// 2. Reassign score by adding 5\n\n// 3. Print score to console\n`,
        verify: (stdout, variables) => {
          if (!variables.score) {
            return { passed: false, message: "Could not find a variable named 'score'." };
          }
          if (variables.score.value !== 15) {
            return { passed: false, message: `Expected 'score' to be 15, but got ${variables.score.value}.` };
          }
          if (!stdout.includes("15")) {
            return { passed: false, message: "Remember to output 'score' to the console using console.log(score)." };
          }
          return { passed: true, message: "Perfect! You successfully declared, reassigned, and printed your score." };
        },
        difficulty: "easy"
      },
      {
        id: "var_practice_2",
        title: "Calculate Circle Area",
        description: "1. Declare a constant variable `PI` and initialize it with `3.14`.\n2. Declare a variable `radius` using `let` and set it to `10`.\n3. Create a variable `area` using `let` that calculates `PI * radius * radius`.\n4. Output `area` to the console.",
        startingCode: `// 1. Declare constant PI\n\n// 2. Declare radius using let\n\n// 3. Calculate area\n\n// 4. Print area\n`,
        verify: (stdout, variables) => {
          if (!variables.PI || !variables.PI.isConst) {
            return { passed: false, message: "Please declare a constant named 'PI'." };
          }
          if (variables.PI.value !== 3.14) {
            return { passed: false, message: "PI should be set to 3.14." };
          }
          if (!variables.radius || variables.radius.value !== 10) {
            return { passed: false, message: "Please declare a variable radius equal to 10." };
          }
          if (!variables.area) {
            return { passed: false, message: "Please declare a variable named 'area'." };
          }
          if (variables.area.value !== 314) {
            return { passed: false, message: `Expected 'area' to be 314, but got ${variables.area.value}.` };
          }
          if (!stdout.includes("314")) {
            return { passed: false, message: "Make sure you console.log the area." };
          }
          return { passed: true, message: "Superb! Constants and math variables configured successfully!" };
        },
        difficulty: "medium"
      },
      {
        id: "var_practice_3",
        title: "Variable Value Swap",
        description: "1. We've initialized `a = 5` and `b = 10` for you.\n2. Swap their values in memory so that `a` becomes `10` and `b` becomes `15`.\n3. Add a line that reassigns `a` to hold `a + b` (which should now yield 25).\n4. Print `a` and `b` to the console.",
        startingCode: `let a = 5;\nlet b = 10;\n\n// 1. Swap and reassign here\n\n// 2. Add a + b and store back in a\n\n// 3. Print both variables\n`,
        verify: (stdout, variables) => {
          if (!variables.a || !variables.b) {
            return { passed: false, message: "Ensure variables 'a' and 'b' remain defined." };
          }
          if (variables.b.value !== 15) {
            return { passed: false, message: `Expected 'b' to swap to 15, but got ${variables.b.value}.` };
          }
          if (variables.a.value !== 25) {
            return { passed: false, message: `Expected 'a' to yield 25 (10 + 15), but got ${variables.a.value}.` };
          }
          if (!stdout.includes("25") || !stdout.includes("15")) {
            return { passed: false, message: "Please output the values of both a and b to the console." };
          }
          return { passed: true, message: "Outstanding! You solved the value swapping puzzle step-by-step!" };
        },
        difficulty: "hard"
      }
    ]
  },
  {
    id: "data-types",
    title: "2. Data Types",
    category: "Basics",
    description: "Explore the primary forms of values in JavaScript: Numbers, Strings, Booleans, and more.",
    theory: `
# Understanding Data Types
In JavaScript, values have different **data types** depending on what kind of information they represent. This tells the computer how to treat the value.

## The 5 Basic Data Types (Primitives)
1. **Number**: Represents numeric values (integers and decimals).
   \`let count = 42;\`
   \`let pi = 3.14;\`
2. **String**: Represents textual data. Must be wrapped in single (\`'\`), double (\`"\`), or backtick (\`\` \` \`\`) quotes.
   \`let name = "Alice";\`
3. **Boolean**: Represents logical values. Can only be **\`true\`** or **\`false\`**.
   \`let isOnline = true;\`
4. **Undefined**: A variable that has been declared but has not yet been assigned a value.
   \`let x;\` // value is undefined
5. **Null**: Explicitly represents the intentional absence of any object value.
   \`let user = null;\`

## Dynamic Typing
JavaScript is **dynamically typed**, meaning variables are not bound to a single data type. A variable holding a number can be reassigned to hold a string:
\`\`\`javascript
let temp = 98.6; // number
temp = "Ninety Eight"; // string (perfectly legal!)
\`\`\`
    `,
    examples: [
      {
        title: "Dynamic Typing in Action",
        code: `let info = 100;\nconsole.log(info);\ninfo = "Information";\nconsole.log(info);`,
        description: "Watch how the same variable 'info' holds a number first, then dynamically holds a string without error."
      },
      {
        title: "Boolean Flags",
        code: `let isHappy = true;\nlet isTired = false;\nconsole.log(isHappy);\nconsole.log(isTired);`,
        description: "Booleans represent yes/no or true/false conditions, which are the backbone of program decision-making."
      }
    ],
    quiz: [
      {
        question: "Which of the following is NOT a primitive data type in JavaScript?",
        options: ["Number", "Boolean", "String", "Array"],
        correctAnswer: 3,
        explanation: "Numbers, Booleans, and Strings are primitive data types. Arrays are objects (reference types)."
      },
      {
        question: "What is the value of 'x' if you run: let x;",
        options: ["null", "undefined", "0", "NaN"],
        correctAnswer: 1,
        explanation: "Declaring a variable without initializing it automatically assigns it the value 'undefined'."
      },
      {
        question: "Which data type can only hold the values 'true' or 'false'?",
        options: ["String", "Number", "Boolean", "Symbol"],
        correctAnswer: 2,
        explanation: "Booleans represent logical entities and can only have two values: true and false."
      }
    ],
    practice: [
      {
        id: "dt_practice_1",
        title: "Create Your Profile",
        description: "Declare three variables: \n1. `userName` (String) set to `\"Coder\"`\n2. `userAge` (Number) set to `25`\n3. `isVerified` (Boolean) set to `true`\nOutput all three to the console.",
        startingCode: `// Write your profile variables below\n`,
        verify: (stdout, variables) => {
          if (!variables.userName || variables.userName.value !== "Coder") {
            return { passed: false, message: "Please declare a variable userName equal to 'Coder'." };
          }
          if (!variables.userAge || variables.userAge.value !== 25) {
            return { passed: false, message: "Please declare a variable userAge equal to 25." };
          }
          if (variables.isVerified === undefined || variables.isVerified.value !== true) {
            return { passed: false, message: "Please declare a variable isVerified equal to true." };
          }
          if (stdout.length < 3) {
            return { passed: false, message: "Make sure to output all three variables to the console using console.log()." };
          }
          return { passed: true, message: "Fantastic! You've declared and printed different data types successfully." };
        },
        difficulty: "easy"
      },
      {
        id: "dt_practice_2",
        title: "Dynamic Type Reassignment",
        description: "1. Declare a variable `temp` using `let` and set it to the number `98.6`.\n2. On the next line, reassign `temp` to the string value `\"Ninety Eight\"`.\n3. Output `temp` to the console.",
        startingCode: `// 1. Declare temp with number 98.6\n\n// 2. Reassign to string\n\n// 3. Print to console\n`,
        verify: (stdout, variables) => {
          if (!variables.temp) {
            return { passed: false, message: "Variable 'temp' is missing." };
          }
          if (variables.temp.value !== "Ninety Eight") {
            return { passed: false, message: `Expected final value of 'temp' to be "Ninety Eight", but got ${JSON.stringify(variables.temp.value)}.` };
          }
          if (!stdout.includes("Ninety Eight")) {
            return { passed: false, message: "Make sure you print 'temp' to the console." };
          }
          return { passed: true, message: "Great! This shows how JS dynamically shifts variables from Number to String types." };
        },
        difficulty: "medium"
      },
      {
        id: "dt_practice_3",
        title: "Unset and Empty Values",
        description: "1. Declare a variable `emptyValue` and initialize it to `null` (representing the intentional absence of a value).\n2. Declare a variable `notDefinedValue` using `let` but do **not** assign it any value (leaving it `undefined`).\n3. Print both variables to the console.",
        startingCode: `// 1. Declare emptyValue set to null\n\n// 2. Declare notDefinedValue empty\n\n// 3. Log both variables\n`,
        verify: (stdout, variables) => {
          if (variables.emptyValue === undefined || variables.emptyValue.value !== null) {
            return { passed: false, message: "emptyValue should be explicitly set to null." };
          }
          if (!variables.hasOwnProperty("notDefinedValue")) {
            return { passed: false, message: "Please declare the variable 'notDefinedValue'." };
          }
          if (variables.notDefinedValue.value !== undefined) {
            return { passed: false, message: "notDefinedValue should remain uninitialized (undefined)." };
          }
          if (stdout.length < 2) {
            return { passed: false, message: "Remember to console.log both values." };
          }
          return { passed: true, message: "Correct! You successfully modeled both null and undefined primitive values." };
        },
        difficulty: "hard"
      }
    ]
  },
  {
    id: "operators",
    title: "3. Operators & Expressions",
    category: "Basics",
    description: "Learn arithmetic operators, shorthand assignments, and string concatenation.",
    theory: `
# Operators in JavaScript
Operators are symbols used to perform actions or math on values.

## Arithmetic Operators
JavaScript includes standard arithmetic operators:
* **\`+\`**: Addition (or string concatenation!)
* **\`-\`**: Subtraction
* **\`*\`**: Multiplication
* **\`/\`**: Division
* **\`%\`**: Modulo (returns the remainder of division)

## Modulo Operator (\`%\`)
The modulo operator returns the leftover remainder of a division.
\`\`\`javascript
let remainder = 10 % 3; // 1 (since 3 goes into 10 three times, leaving 1 leftover)
\`\`\`

## String Concatenation
When you use \`+\` with strings, it merges them together:
\`\`\`javascript
let greeting = "Hello " + "World"; // "Hello World"
let ageMsg = "I am " + 20; // "I am 20" (number automatically becomes a string)
\`\`\`

## Shorthand Operators
Instead of \`x = x + 5\`, you can use \`x += 5\`.
Other shorthands include \`-=\`, \`*=\`, \`/=\`.
    `,
    examples: [
      {
        title: "Modulo Remainder",
        code: `let totalApples = 14;\nlet applesPerBag = 4;\nlet remainingApples = totalApples % applesPerBag;\nconsole.log(remainingApples);`,
        description: "14 divided by 4 is 3 bags with 2 left over. The modulo operator gives us exactly that remainder: 2."
      },
      {
        title: "Shorthand Increment",
        code: `let clicks = 0;\nclicks += 1;\nclicks += 5;\nconsole.log(clicks);`,
        description: "Watch how += increases the clicks variable progressively in memory."
      }
    ],
    quiz: [
      {
        question: "What is the output of '15 % 4' in JavaScript?",
        options: ["3", "1", "2", "0.75"],
        correctAnswer: 0,
        explanation: "15 divided by 4 is 3 with a remainder of 3. (4 * 3 = 12, and 15 - 12 = 3)."
      },
      {
        question: "What is the result of expression: 'Hello' + ' ' + 5?",
        options: ["Hello5", "Hello 5", "Error", "NaN"],
        correctAnswer: 1,
        explanation: "String concatenation stitches strings together. Adding a number to a string converts the number to a string, resulting in 'Hello 5'."
      },
      {
        question: "If let x = 10; x *= 3; what is the new value of x?",
        options: ["13", "7", "30", "103"],
        correctAnswer: 2,
        explanation: "x *= 3 is equivalent to x = x * 3. Since x was 10, the new value is 10 * 3, which is 30."
      }
    ],
    practice: [
      {
        id: "ops_practice_1",
        title: "Remainder Finder",
        description: "Calculate the remainder when `37` is divided by `5` and store the result in a variable named `rem`. Print `rem` to the console.",
        startingCode: `// Find the remainder and print it\n`,
        verify: (stdout, variables) => {
          if (!variables.rem) {
            return { passed: false, message: "Please declare a variable named 'rem'." };
          }
          if (variables.rem.value !== 2) {
            return { passed: false, message: `Expected 'rem' to be 2, but got ${variables.rem.value}.` };
          }
          if (!stdout.includes("2")) {
            return { passed: false, message: "Make sure to print 'rem' to the console." };
          }
          return { passed: true, message: "Awesome! Modulo operator working correctly." };
        },
        difficulty: "easy"
      },
      {
        id: "ops_practice_2",
        title: "Calculate Score Average",
        description: "You've been given 3 numbers. \n1. Calculate their sum and assign it to `sum`.\n2. Divide `sum` by `3` to calculate their average, and assign it to `average`.\n3. Output `average` to the console.",
        startingCode: `let score1 = 80;\nlet score2 = 90;\nlet score3 = 100;\n\n// Calculate sum and average below:\n`,
        verify: (stdout, variables) => {
          if (!variables.sum || variables.sum.value !== 270) {
            return { passed: false, message: "Calculate the sum of all three scores first and store in 'sum'." };
          }
          if (!variables.average || variables.average.value !== 90) {
            return { passed: false, message: "Calculate the average (sum / 3) and store in 'average'." };
          }
          if (!stdout.includes("90")) {
            return { passed: false, message: "Print the average to the console." };
          }
          return { passed: true, message: "Spot on! Modulo, division, and sum arithmetic completed!" };
        },
        difficulty: "medium"
      },
      {
        id: "ops_practice_3",
        title: "Shorthand Modifier Sequence",
        description: "1. Declare a variable `clicks` and initialize it to `0`.\n2. On the next line, increment `clicks` by `1` using the `+=` shorthand.\n3. Multiply `clicks` by `10` using `*=`.\n4. Subtract `3` from `clicks` using `-=`.\n5. Output `clicks` to the console.",
        startingCode: `// 1. Declare clicks\n\n// 2. Increment by 1\n\n// 3. Multiply by 10\n\n// 4. Subtract 3\n\n// 5. Print clicks\n`,
        verify: (stdout, variables) => {
          if (!variables.clicks) {
            return { passed: false, message: "Variable 'clicks' is missing." };
          }
          if (variables.clicks.value !== 7) {
            return { passed: false, message: `Expected clicks to end up as 7 ((0+1)*10 - 3), but got ${variables.clicks.value}.` };
          }
          if (!stdout.includes("7")) {
            return { passed: false, message: "Please log 'clicks' to the console." };
          }
          return { passed: true, message: "Phenomenal! Shorthand mutation chains solved perfectly." };
        },
        difficulty: "hard"
      }
    ]
  },
  {
    id: "input-output",
    title: "4. Input & Output",
    category: "Interaction",
    description: "Learn how programs communicate: writing messages to console and prompting users for inputs.",
    theory: `
# Input & Output
To create interactive programs, code must be able to speak to the outside world (Output) and listen to inputs (Input).

## Output: console.log()
We use \`console.log()\` to print values and debug statements to our screen. The values inside the parentheses are sent to the console log buffer.
\`\`\`javascript
console.log("System Check Passed!");
\`\`\`

## Input: prompt()
A browser-based function that pops up a dialog window asking the user for a text input. It returns the text entered by the user.
\`\`\`javascript
let favoriteColor = prompt("What is your favorite color?");
console.log("Your favorite color is " + favoriteColor);
\`\`\`

## Type Conversions
The \`prompt()\` function **always** returns the input as a **String**, even if the user enters a number! 
If you need to do arithmetic on user input, you must convert it into a number first using \`Number()\`:
\`\`\`javascript
let strAge = prompt("Enter age:"); // e.g. "20" (string)
let numAge = Number(strAge);      // 20 (number)
let nextYear = numAge + 1;        // 21
\`\`\`
    `,
    examples: [
      {
        title: "Interactive Prompt",
        code: `let name = prompt("What is your name?");\nconsole.log("Hello, " + name + "!");`,
        description: "Run this example! It will ask for your name via a custom input prompt, save it, and say hello."
      },
      {
        title: "Input Number Conversion",
        code: `let inputNum = prompt("Enter a number:");\nlet value = Number(inputNum);\nlet double = value * 2;\nconsole.log(double);`,
        description: "Demonstrates converting the prompt's string output to a number using Number() to perform arithmetic correctly."
      }
    ],
    quiz: [
      {
        question: "What is the return data type of the prompt() function?",
        options: ["Number", "String", "Boolean", "Object"],
        correctAnswer: 1,
        explanation: "The prompt() function always returns a String, regardless of whether the user typed numbers or letters."
      },
      {
        question: "How can you convert a text string like '123' into a numeric value in JavaScript?",
        options: ["String('123')", "parseInt() or Number('123')", "makeNumber('123')", "toString('123')"],
        correctAnswer: 1,
        explanation: "The global function Number() or parseInt() takes a string and converts it into a number."
      },
      {
        question: "What will console.log('5' + 5) print?",
        options: ["10", "55", "Error", "undefined"],
        correctAnswer: 1,
        explanation: "Since the first operand is a string ('5'), the '+' operator is treated as string concatenation, converting the second 5 to a string and joining them to make '55'."
      }
    ],
    practice: [
      {
        id: "io_practice_1",
        title: "Name Printer prompt",
        description: "1. Prompt the user with \"Enter name\" and store it in a variable named inputName.\n2. Output \"User: \" + inputName to the console.",
        startingCode: `// Prompt user and store in inputName\n\n// Output User: [name]\n`,
        verify: (stdout, variables) => {
          if (!variables.inputName) {
            return { passed: false, message: "Please prompt the user and store the result in 'inputName'." };
          }
          const hasLogged = stdout.some(line => line.includes("User:"));
          if (!hasLogged) {
            return { passed: false, message: "Remember to output 'User: ' followed by the name to the console." };
          }
          return { passed: true, message: "Great work! You read a text input and printed it successfully." };
        },
        difficulty: "easy"
      },
      {
        id: "io_practice_2",
        title: "The Age Incrementor",
        description: "1. Prompt the user with the message `\"Enter your age:\"` and store the result in a variable named `inputAge`.\n2. Convert `inputAge` to a number and store it in `age`.\n3. Add `10` to `age` and print: `\"In 10 years you will be: \" + age`.",
        startingCode: `// Ask for age, convert, add 10, print result\n`,
        verify: (stdout, variables) => {
          if (!variables.inputAge) {
            return { passed: false, message: "Please prompt the user and store the result in 'inputAge'." };
          }
          if (!variables.age) {
            return { passed: false, message: "Please convert the age to a number and store it in 'age'." };
          }
          const inputVal = Number(variables.inputAge.value);
          if (isNaN(inputVal)) {
            return { passed: false, message: "inputAge should contain a numerical string." };
          }
          if (variables.age.value !== inputVal + 10) {
            return { passed: false, message: "You did not add 10 to age correctly." };
          }
          const hasLoggedCorrectly = stdout.some(line => line.includes("In 10 years you will be:"));
          if (!hasLoggedCorrectly) {
            return { passed: false, message: "Make sure you console.log the final output including: 'In 10 years you will be: '" };
          }
          return { passed: true, message: "Spectacular! You managed user input, conversion, and dynamic string output!" };
        },
        difficulty: "medium"
      },
      {
        id: "io_practice_3",
        title: "Two-Step Mad Libs",
        description: "1. Prompt the user with \"Enter noun:\" and store in noun.\n2. Prompt the user with \"Enter verb:\" and store in verb.\n3. Combine them to print: \"The \" + noun + \" decided to \" + verb to the console.",
        startingCode: `// 1. Prompt for noun\n\n// 2. Prompt for verb\n\n// 3. Print combined sentence\n`,
        verify: (stdout, variables) => {
          if (!variables.noun) {
            return { passed: false, message: "Prompt the user for 'noun'." };
          }
          if (!variables.verb) {
            return { passed: false, message: "Prompt the user for 'verb'." };
          }
          const expectedStart = "The " + variables.noun.value + " decided to " + variables.verb.value;
          if (!stdout.some(line => line.includes(expectedStart))) {
            return { passed: false, message: "Print the correct mad-libs string: 'The [noun] decided to [verb]'" };
          }
          return { passed: true, message: "Fabulous! You collected multiple inputs and assembled a sentence dynamically!" };
        },
        difficulty: "hard"
      }
    ]
  },
  {
    id: "math",
    title: "5. Basic Mathematics",
    category: "Interaction",
    description: "Explore the Math object for rounding, random numbers, and standard operators.",
    theory: `
# The Math Object
JavaScript has a built-in object called **\`Math\`** that provides properties and methods for mathematical constants and functions.

## Standard Precedence (PEMDAS)
Math in JS follows standard PEMDAS order of operations: Parentheses, Exponents, Multiplication/Division, Addition/Subtraction.
\`\`\`javascript
let result = (5 + 3) * 2; // 16, not 11
\`\`\`

## Common Math Operations
* **\`Math.floor(x)\`**: Rounds a number **down** to the nearest whole integer.
  \`Math.floor(5.9);\` // returns 5
* **\`Math.ceil(x)\`**: Rounds a number **up** to the nearest whole integer.
  \`Math.ceil(5.1);\` // returns 6
* **\`Math.round(x)\`**: Rounds a number to the **nearest** whole integer (standard rounding).
  \`Math.round(5.5);\` // returns 6
  \`Math.round(5.4);\` // returns 5

## Random Numbers: Math.random()
* **\`Math.random()\`**: Generates a random decimal number between **\`0\`** (inclusive) and **\`1\`** (exclusive).
* **Creating custom ranges**: To get a random whole number between 1 and 10:
  \`\`\`javascript
  let randomWhole = Math.floor(Math.random() * 10) + 1;
  \`\`\`
  How it works:
  1. \`Math.random()\` gives e.g. \`0.647\`.
  2. \`* 10\` shifts decimal to \`6.47\`.
  3. \`Math.floor()\` chops decimals to \`6\`.
  4. \`+ 1\` shifts range to \`7\`.
    `,
    examples: [
      {
        title: "Random Dice Roll",
        code: `let rawRandom = Math.random();\nlet scaled = rawRandom * 6;\nlet rolled = Math.floor(scaled) + 1;\nconsole.log("You rolled a: " + rolled);`,
        description: "Generates a random roll between 1 and 6, mimicking a 6-sided die. Run it multiple times to see different results!"
      },
      {
        title: "Rounding Functions",
        code: `let value = 4.47;\nconsole.log(Math.floor(value)); // 4\nconsole.log(Math.ceil(value));  // 5\nconsole.log(Math.round(value)); // 4`,
        description: "Visualizes the difference between rounding down (floor), rounding up (ceil), and rounding to nearest (round)."
      }
    ],
    quiz: [
      {
        question: "What does Math.floor(4.9) return?",
        options: ["5", "4", "4.9", "Error"],
        correctAnswer: 1,
        explanation: "Math.floor rounds downwards to the nearest whole integer, yielding 4."
      },
      {
        question: "How do you generate a random decimal number between 0 (inclusive) and 1 (exclusive)?",
        options: ["Math.floor()", "Math.random()", "Math.ceil(Math.random())", "Math.round()"],
        correctAnswer: 1,
        explanation: "Math.random() generates a random float between 0 and 1."
      },
      {
        question: "What is the result of expression: Math.ceil(2.1)?",
        options: ["2", "2.1", "3", "Error"],
        correctAnswer: 2,
        explanation: "Math.ceil rounds upwards to the nearest whole integer, yielding 3."
      }
    ],
    practice: [
      {
        id: "math_practice_1",
        title: "Floor Rounding",
        description: "Use `Math.floor()` to round the float `7.8` down to the nearest whole integer. Store the result in a variable named `roundedDown` and print it to the console.",
        startingCode: `let num = 7.8;\n// Round num down and print it\n`,
        verify: (stdout, variables) => {
          if (!variables.roundedDown) {
            return { passed: false, message: "Ensure you declare a variable named 'roundedDown'." };
          }
          if (variables.roundedDown.value !== 7) {
            return { passed: false, message: "roundedDown must be set using Math.floor(num) to yield 7." };
          }
          if (!stdout.includes("7")) {
            return { passed: false, message: "Log 'roundedDown' to the console." };
          }
          return { passed: true, message: "Great! Math.floor successfully rounds values downwards." };
        },
        difficulty: "easy"
      },
      {
        id: "math_practice_2",
        title: "Ceil and Round Mix",
        description: "1. Round `4.3` up to the nearest whole integer and store it in `roundedUp` using `Math.ceil()`.\n2. Round `4.5` to the nearest whole integer and store it in `roundedNearest` using `Math.round()`.\n3. Output both variables to the console.",
        startingCode: `// 1. Math.ceil 4.3 and store in roundedUp\n\n// 2. Math.round 4.5 and store in roundedNearest\n\n// 3. Print both\n`,
        verify: (stdout, variables) => {
          if (!variables.roundedUp || variables.roundedUp.value !== 5) {
            return { passed: false, message: "roundedUp should yield 5 (Math.ceil of 4.3)." };
          }
          if (!variables.roundedNearest || variables.roundedNearest.value !== 5) {
            return { passed: false, message: "roundedNearest should yield 5 (Math.round of 4.5)." };
          }
          if (stdout.length < 2) {
            return { passed: false, message: "Please print both variables." };
          }
          return { passed: true, message: "Marvelous! Ceiling and rounding functions resolved." };
        },
        difficulty: "medium"
      },
      {
        id: "math_practice_3",
        title: "Random Number Generator",
        description: "Write code to generate a random whole number between `1` and `100` (inclusive). Store the result in a variable named `randomNumber` and print it to the console.",
        startingCode: `// Generate 1-100 random integer and log it\n`,
        verify: (stdout, variables) => {
          if (!variables.randomNumber) {
            return { passed: false, message: "Please declare a variable named 'randomNumber'." };
          }
          const val = variables.randomNumber.value;
          if (typeof val !== 'number' || val % 1 !== 0) {
            return { passed: false, message: "randomNumber must be a whole integer." };
          }
          if (val < 1 || val > 100) {
            return { passed: false, message: `randomNumber was ${val}, which is outside the range 1 to 100.` };
          }
          if (stdout.length === 0) {
            return { passed: false, message: "Make sure you print randomNumber to the console." };
          }
          return { passed: true, message: "Brilliant! You calculated a random integer in the correct range!" };
        },
        difficulty: "hard"
      }
    ]
  }
];
