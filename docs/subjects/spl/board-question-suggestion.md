# Structured Programming Language (SPL) (510201) — Board Questions & Exam Suggestion

Chapter/topic-wise board-question checklist grouped into question **types**, with must-do questions, duplicate topics and a suggested study order for limited time. Priority is based on repetition and recency in the compiled question lists. **No question is guaranteed**, and no marks are invented where the source lists do not show marks.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Chapter 4 → 5 → 8 → 6 → 11 → 7 → 9 → 10 → 12 → 1 → 2 → 3

**Downloadable PDFs**

- **All Chapter Board Questions** (20 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ download="SPL-510201-All-Chapter-Questions.pdf" }
- **Shortcut Basics** (12 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ download="SPL-510201-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ download="SPL-510201-Topicwise-Solved.pdf" }

---

**Subject:** Structured Programming Language (510201)  
**Source:** Chapter 1–12 previous-year question lists compiled in the companion PDF `SPL-510201-All-Chapter-Questions.pdf` (student-compiled secondary source; verify years against the original papers)  
**Total listed questions:** 210

> **Important:** The photos show question numbers and board years, but **no marks**. So no marks are invented here. Priority (★★★ / ★★ / ★) is based only on how often and how recently a question/topic appears in the compiled question lists. No question is guaranteed.

## How to use this checklist

1. Do not study 210 questions one by one. Study one **type** at a time.
2. For each type: learn the topic → solve 1 model question → tick the whole type.
3. Duplicate questions across chapters are marked. Study once, tick in both chapters.
4. Suggested study order for limited time: **Ch 4 → 5 → 8 → 6 → 11 → 7 → 9 → 10 → 12 → 1 → 2 → 3**, then revision of ★★★ types only.
   - Reason: Ch 4, 5, 8, 6 and 11 carry most program questions; Ch 7, 9, 10, 12 are small and quick; Ch 1, 2, 3 are mostly short theory that repeats.

---

## Chapter 1 — Overview of C (Q1–20)

**Topics to learn**
- [ ] Programming language, structured programming language, features of C
- [ ] Structure of a C program, steps of executing a C program, forms of `main()`
- [ ] Header file, preprocessor directive, `#include`, `#define` — why no semicolon
- [ ] `printf()` / `scanf()` vs `getchar()` / `gets()`
- [ ] Algorithm, flowchart, pseudocode, characteristics of structured programming
- [ ] Control structures, functions of `<stdio.h>` and `<math.h>`

**Question types**
1. Definition / features / structure — Q1, 2, 3, 4 ★★★
2. Execution, header file, preprocessor — Q5, 6, 7, 8, 10, 14, 19 ★★★
3. Input/output functions — Q9 ★★
4. Algorithm vs flowchart, pseudocode — Q11, 12, 13, 16 ★★★
5. Algorithm + flowchart programs — Q15 largest of three, Q18 Fahrenheit→Celsius, Q20 quadratic roots ★★★
6. Control structures — Q17 ★★★

**Must-do first:** Q2, Q4, Q3, Q8, Q14, Q11/Q12, Q15, Q17

---

## Chapter 2 — Constants, Variables and Data Types (Q1–40)

**Topics to learn**
- [ ] Variable, value of a variable, declare and initialize a variable
- [ ] Four basic data types, extending range of values, `const` / `volatile`
- [ ] Constant types, symbolic constant, `#define`, variable vs symbolic name
- [ ] Keyword, identifier and its rules, token and types of token
- [ ] Storage class, scope, lifetime, local vs global, automatic vs static
- [ ] `scanf()` general form, `printf()`/`scanf()`, `getchar()` vs `scanf()`
- [ ] Explicit type conversion, library function, syntactic/semantic/runtime/logical error
- [ ] Simple programs: temperature, area/circumference, interchange, quadratic roots

**Question types**
1. Variable, data type, identifier — Q1, 2, 9, 10, 11, 12, 18, 24, 39 ★★★
2. Constant and symbolic constant — Q4, 6, 20, 22, 23, 33, 38 ★★★
3. Storage class, scope, lifetime — Q3, 16, 25, 26, 37 ★★★
4. Input/output and conversion — Q7, 8, 19, 31 ★★
5. Algorithm / simple program — Q5, 13, 14, 17, 21, 28, 32, 35 ★★★
6. Token, error, output, operators — Q15, 25, 27, 29, 30, 34, 36, 40 ★★★

**Must-do first:** Q1, Q2, Q10, Q26, Q22/Q23/Q33/Q38, Q24, Q36, Q37, Q39, Q40

> ⚠️ Book error: Q5 prints `C = (F-32)/8`. Correct formula is `C = (F-32)*5/9`. Do not copy `/8` in the exam. Q8 prints `%S` and `%-2010S`; in C the string specifier is lowercase `%s`, so treat that question's printing as doubtful and verify before memorising.

---

## Chapter 3 — Operators and Expressions (Q1–20)

**Topics to learn**
- [ ] Types of operators in C; operator and expression
- [ ] Logical, relational, bitwise operators
- [ ] Increment/decrement: prefix vs postfix, `++y` vs `y++`, `--a` vs `a--`
- [ ] `sizeof`, conditional (ternary) operator, associativity
- [ ] Explicit conversion, error finding, output tracing, field width
- [ ] Formula programs: triangle area, rectangle, temperature, swap with XOR

**Question types**
1. Operator types and explanation — Q1, 2, 14, 15 ★★★
2. Increment/decrement cluster — Q3, 7, 16, 17, 19 ★★★
3. Formula programs — Q4, 5, 6, 13 ★★★
4. Conversion / ternary / error — Q8, 9, 10, 11 ★★
5. Output tracing — Q18, 20 ★★★
6. Input functions — Q12 ★★ (duplicate of Ch 1 Q9 / Ch 2 Q31)

**Must-do first:** Q1, Q15, Q4, Q18, Q20, and the whole increment/decrement cluster

> ⚠️ Book error: the "Basic Concepts" paragraph of this chapter talks about the D language. It is not about C operators — ignore that paragraph.

---

## Chapter 4 — Decision Making and Branching (Q1–25)

**Topics to learn**
- [ ] Branching, `if`, `if-else`, `else-if` ladder, nested `if-else`
- [ ] `switch` general form and flowchart; `switch` vs `if`; when to use `switch`
- [ ] `break` vs `continue`, `goto`, `switch-break`, null statement
- [ ] Conditional operator as replacement of `if-else`
- [ ] De Morgan's rules, quadratic roots with conditions

**Question types**
1. Form + flowchart of branching statements — Q1, 2, 6, 7, 8, 9, 21, 24, 25 ★★★
2. `break` / `continue` / `goto` — Q4, 12, 13 ★★★
3. Largest/smallest programs — Q3, 20, 23 ★★★
4. Condition-check programs — Q14 prime, Q16 even/odd, Q17 grade, Q18 leap year ★★★
5. Math-condition programs — Q5, 10, 11 ★★
6. Null statement and conditional operator — Q15, 19 ★★

**Must-do first:** Q2, Q4, Q9, Q25, Q3/Q20/Q23, Q17, Q18

Note: Q22 in this chapter is about the `while` statement, which belongs to Chapter 5.

---

## Chapter 5 — Decision Making and Looping (Q1–21)

**Topics to learn**
- [ ] Loop and looping, types of loops in C
- [ ] Entry-controlled (`for`, `while`) vs exit-controlled (`do-while`) loop
- [ ] Differences: `while` vs `do-while`, `while` vs `for`, all three together
- [ ] General form and flowchart of `for` and `while`
- [ ] Counter-controlled vs sentinel-controlled loop, infinite and time-delay loops
- [ ] Uses of `break` and `continue`

**Question types**
1. Loop definition and types — Q1, 6 ★★★
2. Entry/exit control and loop differences — Q2, 3, 9, 15 ★★★
3. Form + flowchart — Q4, 11, 21 ★★★
4. `break` / `continue` — Q14 ★★★ (duplicate of Ch 4 Q4)
5. Loop programs — Q5 factorial, Q10 sum of digits, Q12 multiplication table, Q13 Fibonacci, Q17 GCD, Q19 reverse integer, Q20 sum of series ★★★
6. Code conversion and output — Q7, 8, 16, 18 ★★

**Must-do first:** Q1, Q2, Q4, Q3/Q15, Q14, Q13, Q17, Q19, Q5

> ⚠️ Book error: the "Basic Concepts" paragraph says control statements in **Java**. For your exam it must be **C**.

---

## Chapter 6 — Arrays (Q1–20)

**Topics to learn**
- [ ] Array, linear array, data structure, structured data type
- [ ] Advantages/disadvantages of array, array vs structure
- [ ] Declaration and initialization: one-dimensional and two-dimensional
- [ ] Run-time initialization of array
- [ ] Reading, displaying, reversing, sum and average with array
- [ ] Matrix multiplication and transpose
- [ ] Merge sort steps, extracting part of a string
- [ ] Dynamic memory allocation and linked list vs array (intro)

**Question types**
1. Definition, advantage, comparison — Q1, 2, 5, 10, 11, 14 ★★★
2. Declaration and initialization — Q4, 6, 8, 9, 17 ★★★
3. One-dimensional array programs — Q13, 16, 18, 20 ★★★
4. Matrix programs — Q3, 15 ★★★
5. Sorting / string extraction — Q7, 12 ★★
6. Dynamic allocation / linked list — Q19 ★★★ (duplicate topic of Ch 12)

**Must-do first:** Q1, Q17, Q4, Q2, Q10, Q16/Q18/Q20, Q3, Q19

> ⚠️ Book error: "Basic Concepts" says an array stores objects of the "same or different types". In C, all elements of an array are of the **same type**.

---

## Chapter 7 — Strings (Q1–8) — small chapter, do fully

**Topics to learn**
- [ ] String, character array, storing a word like `"HELLO"`
- [ ] String handling functions in `<string.h>`
- [ ] `gets()` / `puts()`, `strcpy()`, `strcmp()`
- [ ] Limitations of `getchar()` and `scanf()` for reading strings
- [ ] Palindrome test, copying a string and counting characters

**Question types**
1. Definition — Q1, 6, 8 (first part) ★★★
2. String handling functions — Q2, 8 ★★★
3. Palindrome program — Q3, 5 ★★★ (same question twice)
4. Input/output and copy program — Q4, 7 ★★★

**Must-do first:** Q1, Q2, Q8, Q3/Q5, Q7 — practically the whole chapter.

---

## Chapter 8 — User-defined Functions (Q1–24)

**Topics to learn**
- [ ] User-defined function, library function, need/merits/elements of UDF
- [ ] Function definition and general form, function prototype
- [ ] Actual vs formal parameter
- [ ] Call by value vs call by reference, swapping/exchange
- [ ] Recursion, recursion vs iteration, recursive factorial/Fibonacci/`x^n`
- [ ] Scope, visibility, lifetime, static variable output tracing
- [ ] Preprocessor features, macro vs function

**Question types**
1. Definition, need, merits, elements — Q1, 6, 7, 16, 17, 21, 22 ★★★
2. Library function and macro vs function — Q2, 20 ★★
3. Parameters and call by value/reference — Q3, 4, 9, 10, 13 ★★★
4. Recursion cluster — Q5, 8, 12, 15, 18, 23 ★★★
5. Prototype — Q24 ★★★ (duplicate of Ch 10 Q7)
6. Scope/static output and series program — Q11, 14, 19 ★★

**Must-do first:** Q9, Q5, Q8, Q18, Q24, Q3/Q4, Q1, Q2

---

## Chapter 9 — Pointers (Q1–7) — small chapter, do fully

**Topics to learn**
- [ ] Pointer, declaration and initialization of pointer variable
- [ ] Advantages/benefits and demerits of pointer, pointer with array
- [ ] Pointer arithmetic: permitted operators with examples
- [ ] Expression value and output tracing with pointers
- [ ] Exchanging two variables using pointer

**Question types**
1. Definition and declaration — Q1, 3 ★★★
2. Advantages/demerits — Q2, 3 ★★★
3. Arithmetic and output tracing — Q4, 5, 6 ★★★
4. Program — Q7 exchange using pointer ★★★

**Must-do first:** Q1, Q2, Q6, Q7, then Q4/Q5.

---

## Chapter 10 — Structures and Unions (Q1–7) — small chapter

**Topics to learn**
- [ ] Structure and union: definition, syntax, differences
- [ ] Assigning values to structure members in different ways
- [ ] Array vs structure
- [ ] Structure program: student record with total marks and merit position
- [ ] Why prototyping is essential (function topic)

**Question types**
1. Definition and syntax — Q1, 3 ★★★
2. Differences — Q2 structure vs union, Q6 array vs structure ★★★
3. Member assignment and program — Q5, 4 ★★
4. Prototyping — Q7 ★★ (duplicate of Ch 8 Q24)

**Must-do first:** Q2, Q1, Q6, Q3, Q5. Q4 is a long program — do it only after the theory types.

> ⚠️ Book error: "Basic Concepts" says structures group "data and functions". In C, a structure contains **data members only**; functions inside a structure is a C++ idea.

---

## Chapter 11 — File Management in C (Q1–15)

**Topics to learn**
- [ ] File, file mode and types of file mode, text mode vs binary mode
- [ ] Basic file operations, error handling in file operation
- [ ] EOF significance, advantages of file
- [ ] `rewind`/`ftell`, BOF/EOF, `getc`/`putc`
- [ ] `printf()` vs `fprintf()`, `scanf()` vs `fscanf()`
- [ ] One program template for: copy, append, read-and-display, write-then-read

**Question types**
1. File and file mode theory — Q1, 2, 10 ★★★
2. EOF and advantages — Q8 ★★★
3. Distinguish file functions — Q9, 12 ★★★
4. Copy/append/read programs — Q3, 7, 11, 13, 14, 15 ★★★
5. Even/odd file programs — Q4, 6 ★★
6. Error handling — Q5 ★

**Must-do first:** Q2, Q1, Q8, Q14, Q12, and one copy/read template covering Q3/Q11/Q13/Q15.

> ⚠️ Book typo: Q15 says "read data from **keyword**" — it should be **keyboard**.

---

## Chapter 12 — Dynamic Memory Allocation (Q1–3) — smallest chapter, do fully

**Topics to learn**
- [ ] Dynamic memory allocation: definition
- [ ] `malloc()`, `calloc()`, `realloc()`, `free()` — purpose and syntax
- [ ] Difference between `malloc()` and `calloc()`
- [ ] Explicit/run-time initialization of an array

**Question types**
1. Definition — Q3 ★★★
2. `malloc()` / `calloc()` purpose — Q1 ★★★
3. Run-time array initialization — Q2 ★★ (duplicate of Ch 6 Q8)

**Must-do first:** Q1, Q3, Q2 — the whole chapter.

> ⚠️ Book gap: the syntax table does not show type casting, `sizeof` of the element type in a full statement, checking for `NULL`, or `#include <stdlib.h>`. Learn the complete form, not only the table.

---

## Duplicate topics — study once, tick everywhere

- [ ] `getchar()` vs `scanf()` — Ch 1 Q9, Ch 2 Q31, Ch 3 Q12
- [ ] Fahrenheit → Celsius — Ch 1 Q18, Ch 2 Q5, Ch 3 Q13
- [ ] Quadratic equation roots — Ch 1 Q20, Ch 2 Q28, Ch 4 Q10
- [ ] Area/perimeter of circle/rectangle — Ch 2 Q13, 14, 17, 32, 35; Ch 3 Q5
- [ ] Types of operators — Ch 2 Q40, Ch 3 Q1
- [ ] `break` vs `continue` — Ch 4 Q4, Ch 5 Q14
- [ ] Array vs structure — Ch 6 Q10, Ch 10 Q6
- [ ] Run-time array initialization — Ch 6 Q8, Ch 12 Q2
- [ ] Dynamic memory allocation — Ch 6 Q19, Ch 12 Q3
- [ ] Function prototype — Ch 8 Q24, Ch 10 Q7
- [ ] Palindrome string — Ch 7 Q3, Q5
- [ ] Factorial (loop/recursion) — Ch 5 Q5, Ch 8 Q15, Q18
- [ ] Fibonacci — Ch 5 Q13, Ch 8 Q8, Q15
- [ ] Exchange/swap two values — Ch 2 Q21, Ch 3 Q6, Ch 8 Q10/Q13, Ch 9 Q7

## Final revision checklist

- [ ] All ★★★ types solved once without seeing the answer
- [ ] All program templates written from memory: largest/smallest, grade, leap year, factorial, Fibonacci, GCD, reverse, array reverse, matrix, palindrome, file copy, pointer swap
- [ ] All flowchart forms practised: `if-else`, `else-if`, `switch`, `for`, `while`
- [ ] All difference tables revised: algorithm/flowchart, entry/exit loop, call by value/reference, structure/union, array/structure, `malloc`/`calloc`, file modes
- [ ] Output-tracing questions practised: Ch 2 Q34, Ch 3 Q18/Q20, Ch 5 Q16/Q18, Ch 8 Q11, Ch 9 Q4/Q5
