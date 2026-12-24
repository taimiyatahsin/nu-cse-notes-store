# Structured Programming Language (SPL) (510201) — Shortcut Basics

A shortcut revision note that clears the basics of every chapter/topic before you attempt board questions. Read it on this page, or download the PDF version below.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Chapter 4 → 5 → 8 → 6 → 11 → 7 → 9 → 10 → 12 → 1 → 2 → 3

**Downloadable PDFs**

- **All Chapter Board Questions** (20 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ download="SPL-510201-All-Chapter-Questions.pdf" }
- **Shortcut Basics** (12 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ download="SPL-510201-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ download="SPL-510201-Topicwise-Solved.pdf" }

---

**Study order:** Ch 4 → 5 → 8 → 6 → 11 → 7 → 9 → 10 → 12 → 1 → 2 → 3

**How to use:** For each chapter, first read "Basics", then write the "Template" from understanding rather than memorising it, and finally solve the "Must-do" questions. If you can do one type, you can do every question of that type.

**Exam answer order:** Definition → General form / Syntax → Flowchart or Diagram → Example → Points. For a program: Logic → Algorithm/Flowchart → Code → Dry run / Output.

---

## Chapter 4: Decision Making and Branching
### Basics
- Branching: one path if the condition is true, another path if it is false.
- Exam definition: Branching is a decision-making process in which the flow of execution is transferred to one of several possible paths depending on whether a condition is true or false.
- if-else: the if block runs when true, the else block when false. Both never run together.
- else-if ladder: many conditions are checked from top to bottom; the first true one runs.
- Nested if-else: an if-else inside another if-else. An else always matches the nearest if.
- switch: matches one variable against many fixed constant values. A case must be int/char, not float. Without break, fall-through occurs. If no case matches, default runs.
- switch cannot test a range; if-else can. Work such as marks >= 80 needs if-else.
- break exits a loop/switch. continue skips the rest and moves to the next iteration.
- goto jumps to a label, but it makes a program hard to follow, so it is better to avoid it.
- Null statement: a lone semicolon ; that does nothing.
### Template
```c
if (condition) {
    statement_1;
} else {
    statement_2;
}
```
```c
switch (expression) {
    case constant_1:
        statement_1;
        break;
    default:
        default_statement;
}
```
### Must-do
- Q2 switch form+flowchart, Q4 break vs continue, Q9/Q25 if-else form+flowchart
- Q3/Q20/Q23 largest/smallest, Q17 grade, Q18 leap year, Q16 even/odd, Q14 prime
### Common mistakes
- if (condition); — the semicolon makes the if empty.
- if (x = 5) assigns; comparison is if (x == 5).
- Leap year: (year%400==0) || (year%4==0 && year%100!=0)

---

## Chapter 5: Decision Making and Looping
### Basics
- Loop: repeating a task while a condition remains true.
- Entry-controlled loop: the condition is checked first, then the body runs. for, while.
- Exit-controlled loop: the body runs once first, then the condition is checked. do-while.
- for loop: initialization, condition and increment in one line. Best when the number of repetitions is known.
- while loop: the condition is checked first, so the body may not run at all.
- do-while: the body runs at least once.
- Counter-controlled: the loop ends by count. Sentinel-controlled: the loop ends when a special value is received.
- Infinite loop: the condition never becomes false.
### Template
```c
for (i = 1; i <= n; i++) {
    statement;
}
```
```c
while (condition) {
    statement;
}
```
```c
do {
    statement;
} while (condition);
```
### Program logic shortcuts
- Factorial: fact = 1; for i=1..n fact = fact * i;
- Sum of digits: digit = n % 10; sum += digit; n = n / 10;
- Reverse number: rev = rev * 10 + n % 10; n = n / 10;
- Fibonacci: c = a + b; a = b; b = c;
- GCD: while b != 0, temp = b; b = a % b; a = temp;
- Sum series: sum = 0; for i=1..50 sum += i;
### Must-do
- Q1 loop definition, Q2 entry vs exit, Q4 for form+flowchart, Q3/Q15 loop differences
- Q14 break/continue, Q13 Fibonacci, Q17 GCD, Q19 reverse, Q5 factorial, Q21 while flowchart

---

## Chapter 8: User-defined Functions
### Basics
- Function: a separate block for one specific task, which can be used again and again.
- User-defined function: written by the programmer. Library function: ready-made in C, such as printf, scanf, sqrt.
- Actual parameter: the value sent when the function is called.
- Formal parameter: the variable in the function definition that receives the value.
- Call by value: a copy of the value is sent, so the original does not change.
- Call by reference: the address is sent, so the original changes. In C this is done with pointers.
- Recursion: a function calls itself. Without a base case it runs infinitely.
- Recursion vs iteration: recursion uses function calls, iteration uses a loop. A loop uses less memory.
- Function prototype: declares the function name, return type and parameters in advance. A prototype is needed when the definition comes later.
- Macro vs function: a macro is replaced by the preprocessor and has no type checking. A function has type checking.
### Template
```c
return_type function_name(parameter_list);   // prototype

return_type function_name(parameter_list) {
    statement;
    return value;
}
```
```c
int factorial(int n) {
    if (n == 0)
        return 1;
    return n * factorial(n - 1);
}
```
### Must-do
- Q9 call by value vs reference, Q5 recursion, Q8 Fibonacci, Q18 factorial recursion
- Q24 prototype, Q3/Q4 actual vs formal, Q1 UDF definition, Q2 library function

---

## Chapter 6: Arrays
### Basics
- Array: many data items of one type stored in sequence under one name. The index starts at 0.
- Linear / one-dimensional array: data in one row. Two-dimensional array: rows and columns, like a matrix.
- An array has a fixed size, which is its limitation. A structure can hold data of different types.
- Array vs structure: an array holds the same type; a structure can hold different types.
- Run-time initialization: filling an array with input through a loop while the program runs.
- Data structure: a way of organising data so that it can be used easily.
### Template
```c
int a[5] = {10, 20, 30, 40, 50};
int b[2][3] = {{1,2,3}, {4,5,6}};
for (i = 0; i < n; i++)
    scanf("%d", &a[i]);
for (i = n - 1; i >= 0; i--)
    printf("%d ", a[i]);
```
### Program logic shortcuts
- Sum/average: find the sum with a loop, average = (float)sum / n;
- Reverse display: print from the last index to the first.
- Matrix transpose: b[j][i] = a[i][j];
- Matrix multiply: c[i][j] += a[i][k] * b[k][j];
- Merge sort: divide the array, sort the parts, then merge them.
### Must-do
- Q1 array definition, Q17 linear array, Q4 declare/initialize, Q2 advantages/disadvantages
- Q10 array vs structure, Q16/Q18/Q20 reverse/read-display, Q3 matrix multiply, Q19 dynamic allocation

---

## Chapter 11: File Management in C
### Basics
- File: data stored on disk, so it remains even after the program ends.
- File modes: r = read, w = write (old content is erased), a = append (added at the end), r+ = read+write, w+, a+. In binary mode b is added, such as rb, wb.
- Text mode: data as characters. Binary mode: data as bytes.
- EOF: End Of File, indicating the end of the file. Its value is -1.
- Basic operations: open with fopen, read/write, close with fclose.
- getc reads one character from a file, putc writes one character to a file.
- fprintf writes to a file, printf writes to the screen. fscanf reads from a file, scanf reads from the keyboard.
- rewind takes the file pointer to the beginning. ftell gives the current position.
- Error handling: fopen returns NULL if it fails, so the result must be checked.
### Template
```c
FILE *fp;
fp = fopen("INPUT.txt", "w");
if (fp == NULL) {
    printf("File cannot be opened");
    return 1;
}
fprintf(fp, "Hello");
fclose(fp);
```
```c
int ch;
while ((ch = getc(fp1)) != EOF)
    putc(ch, fp2);
```
### Must-do
- Q2 file modes, Q1 file definition, Q8 EOF, Q14 read-write another file
- Q12 printf/fprintf and scanf/fscanf differences, Q3 append, Q11 copy, Q13/Q15 read-display

---

## Chapter 7: Strings
### Basics
- String: an array of characters ending with the null character '\0'.
- char name[] = "HELLO"; here the size is 6, because of the '\0' at the end.
- String functions are in string.h: strlen for length, strcpy for copy, strcat for joining, strcmp for comparison, strrev for reverse.
- gets reads a line, puts prints a line. scanf stops at a space, so reading a full line with it is a problem.
- getchar reads one character.
- Palindrome: the same when reversed, such as MADAM.
### Template
```c
char s[100];
gets(s);
puts(s);
printf("%d", strlen(s));
```
```c
// palindrome logic
len = strlen(s);
for (i = 0; i < len / 2; i++) {
    if (s[i] != s[len - 1 - i])
        flag = 0;
}
```
### Must-do
- Q1 string, Q2 string handling functions, Q8 gets/puts and strcpy/strcmp
- Q3/Q5 palindrome, Q7 copy string and count characters
### Common mistakes
- Strings must not be compared with ==; strcmp must be used.
- gets is unsafe, but it appears in old exam questions.

---

## Chapter 9: Pointers
### Basics
- Pointer: a variable that holds the address of another variable.
- & means address of. * means the value at that address.
- int *p; means p is a pointer to an int. p = &x; puts the address of x into p. *p means the value of x.
- With pointers, a function can change the original variable, arrays can be used easily, and dynamic memory can be used.
- Demerit: using a wrong address can crash the program, and pointers are hard to understand.
- Pointer arithmetic: p++, p--, p + n, p - n, and the difference of two pointers. Pointers cannot be added, multiplied or divided.
- An array name is the address of its first element. *(a + i) and a[i] are the same.
### Template
```c
int x = 10;
int *p = &x;
printf("%d", *p);   // output 10
```
```c
void exchange(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
```
### Must-do
- Q1 pointer, Q2 merits/demerits, Q6 pointer arithmetic, Q7 exchange using pointer, Q4/Q5 output

---

## Chapter 10: Structures and Unions
### Basics
- Structure: data of different types kept together, such as a student's name, roll and marks.
- Union: like a structure, but all members share one memory. Only one member's value is valid at a time.
- The size of a structure is about the sum of its members' sizes. The size of a union is the size of its largest member.
- Member access: with the dot operator, such as s.roll
- Array vs structure: an array holds the same type, a structure holds different types.
### Template
```c
struct student {
    char name[50];
    int roll;
    float marks;
};
struct student s;
s.roll = 10;
```
```c
union data {
    int i;
    float f;
    char c;
};
```
### Must-do
- Q2 structure vs union difference, Q1 definition, Q6 array vs structure, Q3 syntax, Q5 assigning values

---

## Chapter 12: Dynamic Memory Allocation
### Basics
- Dynamic memory allocation: taking memory as needed while the program runs.
- malloc: allocates memory, and its values are garbage. calloc: allocates memory and fills it with zeros.
- realloc: makes previously allocated memory larger or smaller.
- free: releases the memory.
- The header file stdlib.h is required. If memory is not available, NULL is returned, so it must be checked.
### Template
```c
int *p;
p = (int*) malloc(n * sizeof(int));
p = (int*) calloc(n, sizeof(int));
p = (int*) realloc(p, new_n * sizeof(int));
free(p);
```
### Must-do
- Q1 malloc/calloc purpose, Q3 dynamic allocation definition, Q2 run-time array initialization

---

## Chapter 1: Overview of C
### Basics
- Programming language: a language for giving instructions to a computer.
- Structured programming: organising a program into small blocks/functions and using goto sparingly.
- Features of C: simple, portable, fast, structured, a rich library, and it can also do low-level work.
- Structure of a C program: header file, main function, declarations, statements, return.
- Execution steps: source code → compile → object code → link → executable → run.
- Header file: contains the declarations of ready-made functions, such as stdio.h, math.h.
- A preprocessor directive starts with # and needs no semicolon. #include adds a file, #define creates a constant.
- Algorithm: the step-by-step rules for solving a problem. Flowchart: an algorithm in pictures. Pseudocode: an algorithm in simple language.
- Properties of an algorithm: finiteness, definiteness, input, output, effectiveness.
- Control structures: sequence, selection (if/switch), iteration (loop).
### Template
```c
#include <stdio.h>
int main() {
    printf("Hello");
    return 0;
}
```
### Must-do
- Q2 structured programming, Q4 structure of C program, Q3 features of C
- Q8 include/define, Q14 preprocessor/header, Q11/Q12 algorithm-flowchart, Q15 largest flowchart, Q17 control structures

---

## Chapter 2: Constants, Variables and Data Types
### Basics
- Variable: a named memory location whose value can change.
- Constant: its value does not change. Symbolic constant: a constant given a name with #define.
- Data types: int for whole numbers, float for decimals, double for larger decimals, char for one character.
- Identifier: the name of a variable/function. It starts with a letter or underscore, contains no space, and cannot be a keyword.
- Keyword: a reserved word of C, such as int, if, return. It cannot be used as an identifier.
- Token: the smallest unit of a program. Keywords, identifiers, constants, operators, special symbols.
- Storage classes: auto, register, static, extern. Scope is where it can be used; lifetime is how long it exists.
- A local variable is inside a function; a global variable is outside functions.
- Explicit conversion: changing the type with a cast, such as (float)sum / n.
- const does not allow the value to be changed. volatile means the value may change from outside.
### Template
```c
int roll = 10;
float marks = 85.5;
char grade = 'A';
#define PI 3.1416
```
### Formula shortcuts
- Celsius: C = (F - 32) * 5 / 9. The /8 printed in the book is wrong.
- Circle area: PI * r * r. Circumference: 2 * PI * r.
- Rectangle area: length * width. Perimeter: 2 * (length + width).
### Must-do
- Q1 variable, Q2 declare/initialize, Q10 four basic data types, Q26 local vs global
- Q22/Q23/Q33/Q38 symbolic constant, Q36 token, Q37 storage class, Q39 identifier rules, Q40 operators

---

## Chapter 3: Operators and Expressions
### Basics
- Operator: a symbol that performs an operation, such as +, -, *. Expression: a combination of operators and operands.
- Arithmetic: + - * / %. % means remainder and works only with int.
- Relational: < > <= >= == != . The result is true/false.
- Logical: && AND, || OR, ! NOT.
- Bitwise: & | ^ ~ << >> . These work on bits.
- Increment ++ means increasing by 1; decrement -- means decreasing by 1.
- Prefix ++y: increases first, then is used. Postfix y++: is used first, then increases.
- sizeof: tells how many bytes a data type/variable occupies.
- Conditional operator: condition ? value1 : value2. A short if-else.
- Associativity: the direction in which operators of the same priority are evaluated.
### Template
```c
int y = 5;
printf("%d", ++y);  // 6
printf("%d", y++);  // 6, then y = 7
int max = (a > b) ? a : b;
```
### Formula shortcuts
- Triangle area: s = (a+b+c)/2; area = sqrt(s*(s-a)*(s-b)*(s-c));
- Swap with XOR: a = a ^ b; b = a ^ b; a = a ^ b;
### Must-do
- Q1 operator types, Q15 logical/relational/inc-dec/sizeof/conditional, Q4 triangle area
- Q18/Q20 output, increment/decrement cluster Q3/Q7/Q16/Q17/Q19

---

## Duplicate topics: study once, cover many
- getchar vs scanf: Ch 1, 2, 3
- Fahrenheit to Celsius: Ch 1, 2, 3
- Quadratic roots: Ch 1, 2, 4
- Area/perimeter: Ch 2, 3
- Operator types: Ch 2, 3
- break vs continue: Ch 4, 5
- Array vs structure: Ch 6, 10
- Run-time array initialization: Ch 6, 12
- Dynamic allocation: Ch 6, 12
- Function prototype: Ch 8, 10
- Factorial/Fibonacci: Ch 5, 8
- Swap/exchange: Ch 2, 3, 8, 9

## Final revision
- Flowchart forms: if-else, else-if, switch, for, while
- Difference tables: algorithm/flowchart, entry/exit loop, call by value/reference, structure/union, array/structure, malloc/calloc
- Program templates: largest/smallest, grade, leap year, factorial, Fibonacci, GCD, reverse, array reverse, matrix, palindrome, file copy, pointer swap
- Output practice: Ch 2 Q34, Ch 3 Q18/Q20, Ch 5 Q16/Q18, Ch 8 Q11, Ch 9 Q4/Q5
