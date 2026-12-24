# Structured Programming Language (SPL) (510201) — Topic-wise Solved

One model solution for each question type. Learn the type once, then solve every board question of that type by changing only the numbers or conditions. These are model solutions by type, not separate solutions to every listed question.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Chapter 4 → 5 → 8 → 6 → 11 → 7 → 9 → 10 → 12 → 1 → 2 → 3

**Downloadable PDFs**

- **All Chapter Board Questions** (20 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-All-Chapter-Questions.pdf){ download="SPL-510201-All-Chapter-Questions.pdf" }
- **Shortcut Basics** (12 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Shortcut-Basics.pdf){ download="SPL-510201-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/spl/SPL-510201-Topicwise-Solved.pdf){ download="SPL-510201-Topicwise-Solved.pdf" }

---

**How to study:** For each type, first understand the Logic, then look at the Code, and finally do the Dry run yourself and check it. If you can do one type, every question of that type is solved by the same rule; only the numbers or conditions change.

**Order for writing a program in the exam:** Logic (2-3 lines) → Algorithm/Flowchart → Code → Output.

---

## Type 1: Branching (Ch 4)
### Model: Finding the grade
Logic: check the marks from top to bottom. The grade of the first true condition is printed.
```c
#include <stdio.h>
int main() {
    int marks;
    scanf("%d", &marks);
    if (marks >= 80)
        printf("A+");
    else if (marks >= 70)
        printf("A");
    else if (marks >= 60)
        printf("A-");
    else if (marks >= 50)
        printf("B");
    else if (marks >= 40)
        printf("C");
    else
        printf("F");
    return 0;
}
```
Dry run: marks = 65. 65>=80 is false, 65>=70 is false, 65>=60 is true, so the output is A-. The remaining conditions are not checked.
### Model: Leap year
```c
if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
    printf("Leap year");
else
    printf("Not leap year");
```
Dry run: year=2024, 2024%4=0 and 2024%100=24, so it is a leap year. year=1900, 1900%100=0 but 1900%400=300, so it is not a leap year.
### Model: Largest of three
```c
if (a > b && a > c)
    printf("%d is largest", a);
else if (b > c)
    printf("%d is largest", b);
else
    printf("%d is largest", c);
```
### Remember about switch
- Use switch to match fixed values, if-else to test a range.
- Without break, the next case also runs; this is fall-through.
- Even/odd: if n % 2 == 0, the number is even. Prime: check whether it is divisible by any number from 2 to n/2.

---

## Type 2: Looping (Ch 5)
### Model: Factorial
Logic: start with fact=1 and multiply from 1 to n.
```c
int fact = 1;
for (i = 1; i <= n; i++)
    fact = fact * i;
printf("%d", fact);
```
Dry run n=4: fact=1, i=1 fact=1, i=2 fact=2, i=3 fact=6, i=4 fact=24.
### Model: Fibonacci
```c
int a = 0, b = 1, c;
for (i = 1; i <= n; i++) {
    printf("%d ", a);
    c = a + b;
    a = b;
    b = c;
}
```
Dry run: output 0 1 1 2 3 5 8 ...
### Model: Reverse number and sum of digits
```c
int rev = 0, sum = 0;
while (n > 0) {
    int digit = n % 10;
    sum = sum + digit;
    rev = rev * 10 + digit;
    n = n / 10;
}
```
Dry run n=123: digits 3,2,1. sum=6, rev=321.
### Model: GCD
```c
while (b != 0) {
    int temp = b;
    b = a % b;
    a = temp;
}
printf("%d", a);
```
Dry run a=12,b=18: temp=18,b=12,a=18; temp=12,b=6,a=12; temp=6,b=0,a=6. GCD=6.
### Loop differences
- for/while: condition first, so the body may not run. Entry-controlled.
- do-while: body once first, then the condition. Exit-controlled.
- break ends the loop; continue moves to the next iteration.

---

## Type 3: Functions (Ch 8)
### Model: Factorial by recursion
Logic: n! = n x (n-1)!. 0! = 1 is the base case.
```c
int factorial(int n) {
    if (n == 0)
        return 1;
    return n * factorial(n - 1);
}
```
Dry run factorial(4) = 4 x factorial(3) = 4 x 3 x factorial(2) = 4 x 3 x 2 x 1 x 1 = 24.
### Call by value vs reference
- Call by value: a copy is sent, so the original does not change. Swap will not work.
- Call by reference: the address is sent, so the original changes. A pointer is required.
```c
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
// call: swap(&x, &y);
```
### Remember
- The actual parameter is at the call; the formal parameter is in the definition.
- Prototype: return_type name(parameter); declared in advance.
- Without a base case in recursion, the calls continue infinitely.

---

## Type 4: Arrays (Ch 6)
### Model: Sum and average
```c
int sum = 0;
for (i = 0; i < n; i++)
    sum = sum + a[i];
float avg = (float)sum / n;
```
Dry run a={10,20,30}: sum=60, avg=20.0. Without (float), the quotient would be a whole number.
### Model: Reverse display
```c
for (i = n - 1; i >= 0; i--)
    printf("%d ", a[i]);
```
Dry run a={10,20,30}: output 30 20 10. The index starts at 0, and the last index is n-1.
### Model: Matrix transpose
```c
for (i = 0; i < row; i++)
    for (j = 0; j < col; j++)
        b[j][i] = a[i][j];
```
Logic: rows become columns, and columns become rows.
### Model: Matrix multiplication
```c
for (i = 0; i < r1; i++)
    for (j = 0; j < c2; j++) {
        c[i][j] = 0;
        for (k = 0; k < c1; k++)
            c[i][j] += a[i][k] * b[k][j];
    }
```

---

## Type 5: File (Ch 11)
### Model: Copying from one file to another
Logic: open the first file in read mode and the second in write mode. Read and write characters until EOF is reached.
```c
FILE *fp1, *fp2;
int ch;
fp1 = fopen("INPUT.txt", "r");
fp2 = fopen("OUTPUT.txt", "w");
if (fp1 == NULL || fp2 == NULL) {
    printf("File cannot be opened");
    return 1;
}
while ((ch = getc(fp1)) != EOF)
    putc(ch, fp2);
fclose(fp1);
fclose(fp2);
```
### Remember the modes
- r read, w write (erases the old content), a append (adds at the end).
- printf writes to the screen, fprintf to a file. scanf reads from the keyboard, fscanf from a file.
- EOF means the end of the file.

---

## Type 6: Strings (Ch 7)
### Model: Palindrome check
Logic: compare the first character with the last, the second with the second-last, and so on.
```c
int len = strlen(s);
int flag = 1;
for (i = 0; i < len / 2; i++) {
    if (s[i] != s[len - 1 - i])
        flag = 0;
}
if (flag == 1)
    printf("Palindrome");
else
    printf("Not palindrome");
```
Dry run s=MADAM: M=M, A=A, so it is a palindrome. s=HELLO: H and O do not match, so it is not.
### String functions
- strlen length, strcpy copy, strcat join, strcmp compare.
- A string ends with a null character, so the size of HELLO is 6.

---

## Type 7: Pointers (Ch 9)
### Model: Swap using pointers
This is the swap from Type 3 above. & gives the address, * gives the value at that address.
Dry run x=5,y=9: temp=5, x=9, y=5.
### Output practice
```c
int x = 10;
int *p = &x;
*p = 20;
printf("%d", x);
```
Output 20, because *p and x are the same location.
### Pointer arithmetic
- p++ moves to the next element. *(a+i) and a[i] are the same.
- Pointers cannot be added or multiplied.

---

## Type 8: Structure and Union (Ch 10)
### Model: Student structure
```c
struct student {
    char name[50];
    int roll;
    float marks;
};
struct student s;
s.roll = 10;
s.marks = 85.5;
printf("%d %.2f", s.roll, s.marks);
```
### Differences
- Structure: all members have separate memory; the size is about the sum of the members.
- Union: all members share one memory; the size equals the largest member. Only one value is valid at a time.
- An array holds the same type; a structure holds data of different types.

---

## Type 9: Dynamic Memory (Ch 12)
### Model: Run-time array
```c
int *p;
p = (int*) malloc(n * sizeof(int));
if (p == NULL) {
    printf("Memory not available");
    return 1;
}
for (i = 0; i < n; i++)
    scanf("%d", &p[i]);
free(p);
```
- malloc allocates memory with garbage values. calloc allocates memory filled with zeros.
- realloc changes the size, free releases the memory. stdlib.h is required.

---

## Type 10: Overview, Algorithm, Flowchart (Ch 1)
### Model: Largest of two, algorithm
- Step 1: Start
- Step 2: Read a, b
- Step 3: If a > b, print a is largest, else print b is largest
- Step 4: Stop
### Flowchart symbols
- Oval: start/stop. Parallelogram: input/output. Rectangle: process. Diamond: decision. Arrow: flow.
### Remember
- Properties of an algorithm: finiteness, definiteness, input, output, effectiveness.
- #include adds a header file, #define creates a constant. No semicolon is needed.
- Control structures: sequence, selection, iteration.

---

## Type 11: Variables and Data Types (Ch 2)
### Model: Fahrenheit to Celsius
```c
float f, c;
scanf("%f", &f);
c = (f - 32) * 5 / 9;
printf("%.2f", c);
```
Dry run f=212: (212-32)=180, 180*5/9=100. Output 100.00. The /8 in the book is wrong.
### Remember
- int whole number, float decimal, double larger decimal, char character.
- An identifier starts with a letter/underscore, cannot be a keyword, and contains no space.
- Local is inside a function, global is outside.
- Circle area = 3.1416 * r * r.

---

## Type 12: Operators (Ch 3)
### Model: Triangle area
```c
float s = (a + b + c) / 2;
float area = sqrt(s * (s-a) * (s-b) * (s-c));
```
math.h is required for sqrt.
### Output practice
```c
int y = 5;
printf("%d", ++y);
printf("%d", y++);
printf("%d", y);
```
Output: 6, 6, 7. Prefix increases first; postfix increases afterwards.
### Model: Conditional operator
```c
int max = (a > b) ? a : b;
```
### Remember
- % is the remainder, for int only. == compares, = assigns.
- && AND, || OR, ! NOT. sizeof gives the size in bytes.

---

## Final words
- Understand each type's model and write it once yourself, then solve the must-do questions from the checklist.
- Changing the numbers does not change the logic. If the condition changes, change only the condition.
- For output questions, do the dry run on paper, not in your head.
