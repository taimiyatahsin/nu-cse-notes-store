---
hide:
  - navigation
  - toc
---

<div class="portal-hero" markdown>
## Every semester. Every PDF. One place.

Notes, board questions and PDFs for NU CSE students.

[Pick your semester](#pick-your-semester){ .md-button .md-button--primary }
[All PDFs Library](tools/pdf-library.md){ .md-button }
[Academic toolkit](#your-academic-toolkit){ .md-button }

</div>

## Overview

[Open the full overview](cinematic-overview.html){ .md-button .md-button--primary }

<div class="cine" id="cine-overview">
  <div class="cine-stage">
    <section class="cine-act is-active"><p class="cine-eyebrow">ACADEMIC HUB</p><h3>Your academic toolkit</h3><p>CGPA Calculator · Programming Hub · Exam Suggestion · Formula Sheets · Notes Library · Study Dashboard</p></section>
    <section class="cine-act"><p class="cine-eyebrow">COMPLETE ROADMAP</p><h3>Eight semesters, clearly mapped</h3><p>All eight semesters, clearly mapped.</p></section>
    <section class="cine-act"><p class="cine-eyebrow">CLEAN &amp; ORGANISED</p><h3>Notes you can actually read</h3><p>Crisp, printable PDFs sorted by subject code, with key equations and solved board questions.</p></section>
    <section class="cine-act"><p class="cine-eyebrow">NU CSE NOTES STORE</p><h3>Every semester. Every PDF. One place.</h3><p><a class="md-button md-button--primary" href="subjects/semester-1/">Explore Semester 1</a></p></section>
  </div>
  <div class="cine-bar"><button type="button" class="cine-btn" id="cine-toggle">Pause</button><div class="cine-track"><div class="cine-fill" id="cine-fill"></div></div><span class="cine-time" id="cine-time">00:00 / 00:24</span><button type="button" class="cine-btn" id="cine-replay">Replay</button></div>
</div>
<script>
(function(){var acts=document.querySelectorAll('#cine-overview .cine-act');if(!acts.length)return;var i=0,t=0,playing=true,D=6,T=D*acts.length;
var fill=document.getElementById('cine-fill'),time=document.getElementById('cine-time'),btn=document.getElementById('cine-toggle');
function fmt(s){return '00:'+String(Math.floor(s)).padStart(2,'0')}
function show(n){acts.forEach(function(a,k){a.classList.toggle('is-active',k===n)})}
setInterval(function(){if(!playing)return;t+=0.1;if(t>=T){t=0}var n=Math.floor(t/D);if(n!==i){i=n;show(i)}fill.style.width=(t/T*100)+'%';time.textContent=fmt(t)+' / '+fmt(T)},100);
btn.onclick=function(){playing=!playing;btn.textContent=playing?'Pause':'Play'};
document.getElementById('cine-replay').onclick=function(){t=0;i=0;show(0);playing=true;btn.textContent='Pause'};})();
</script>

## Recently added

1. [SPL Board Questions & Exam Suggestion](subjects/spl/board-question-suggestion.md)
2. [SPL Shortcut Basics](subjects/spl/shortcut-basics.md)
3. [SPL Topic-wise Solved](subjects/spl/topicwise-solved.md)
4. [EEC Board Questions & Exam Suggestion](subjects/eec/board-question-suggestion.md)
5. [EEC Shortcut Basics](subjects/eec/shortcut-basics.md)
6. [EEC Topic-wise Solved](subjects/eec/topicwise-solved.md)
7. [Physics Board Questions & Exam Suggestion](subjects/phy/board-question-suggestion.md)
8. [Physics Shortcut Basics](subjects/phy/shortcut-basics.md)
9. [Physics Topic-wise Solved](subjects/phy/topicwise-solved.md)
10. [Semester 1 PDF Library](subjects/semester-1/pdf-library.md)

## Find it fast

[Semester 1](subjects/semester-1/index.md){ .md-button .md-button--primary }
[PDF Library](tools/pdf-library.md){ .md-button }
[Exam Suggestion](tools/exam-suggestion.md){ .md-button }
[CGPA Calculator](tools/cgpa-calculator.md){ .md-button }
[Formula Sheets](tools/formula-sheets.md){ .md-button }

## Your academic toolkit


<div class="grid cards toolkit-cards" markdown>

-   :material-calculator-variant-outline: **CGPA Calculator**

    Semester GPA and cumulative CGPA from credits and grade points.

    [Open calculator](tools/cgpa-calculator.md)

-   :material-code-braces: **Programming Hub**

    C programming concepts with worked examples to practise.

    [Open programming hub](tools/programming-hub.md)

-   :material-target: **Exam Suggestion**

    Board-question checklists, types, must-do questions and PDFs.

    [Open exam suggestion](tools/exam-suggestion.md)

-   :material-function-variant: **Formula Sheets**

    Quick formula references for every semester.

    [View formula sheets](tools/formula-sheets.md)

-   :material-notebook-outline: **Notes Library**

    Search and filter notes, lab materials and revision guides.

    [Browse notes](tools/notes-library.md)

-   :material-view-dashboard-outline: **Study Dashboard**

    Saved pages and your own reading progress in one place.

    [Open dashboard](tools/study-dashboard.md)

</div>

## Pick your semester


<div class="grid cards semester-cards" markdown>

-   **01 · Year 1 — Semester 1**

    SPL, SPL Lab, EEC, EEC Lab, Calculus, Physics and English, with exam suggestion PDFs.

    [Explore Semester 1](subjects/semester-1/index.md)

-   **02 · Year 1 — Semester 2 · Coming soon**

    [Open Semester 2](subjects/semester-2/index.md)

-   **03 · Year 2 — Semester 3 · Coming soon**

    [Open Semester 3](subjects/semester-3/index.md)

-   **04 · Year 2 — Semester 4 · Coming soon**

    [Open Semester 4](subjects/semester-4/index.md)

-   **05 · Year 3 — Semester 5 · Coming soon**

    [Open Semester 5](subjects/semester-5/index.md)

-   **06 · Year 3 — Semester 6 · Coming soon**

    [Open Semester 6](subjects/semester-6/index.md)

-   **07 · Year 4 — Semester 7 · Coming soon**

    [Open Semester 7](subjects/semester-7/index.md)

-   **08 · Year 4 — Semester 8 · Coming soon**

    [Open Semester 8](subjects/semester-8/index.md)

</div>

## First semester

<details class="semester-toggle" markdown>
<summary><strong>First semester subjects — tap to open</strong></summary>

1. [Structured Programming Language (510201)](subjects/spl/index.md)
2. [SPL Laboratory (510202)](subjects/spl-lab/index.md)
3. [Electrical and Electronic Circuits (510203)](subjects/eec/index.md)
4. [EEC Laboratory (510204)](subjects/eec-lab/index.md)
5. [Calculus (510205)](subjects/cal/index.md)
6. [Physics (510207)](subjects/phy/index.md)
7. [English (510209)](subjects/eng/index.md)

[View the complete First Semester directory](subjects/semester-1/index.md)

</details>

## Official university links

- [NU official website](https://www.nu.ac.bd/)
- [Admission and registration notices](https://www.nu.ac.bd/Admission-and-Registration-Cell-Notices.php)
- [Examination Controller notices](https://www.nu.ac.bd/Exam-Controller-Office-Notices.php)
- [Official notice and instruction board](https://newsite.nu.ac.bd/noticeinstruction.php)
- [Online exam form fill-up](https://newsite.nu.ac.bd/online-form-fill-up.php?lang=en)
- [NU results](http://result.nu.ac.bd)
- [Professional syllabus archive](https://www.nu.ac.bd/syllabus-professionals.php)

## About the materials

Independent study resource, not an official National University website. Confirm your syllabus and exam scope with your department.

## Feedback and resource requests

[Email taimiyatahsin1@gmail.com](mailto:taimiyatahsin1@gmail.com?subject=NU%20CSE%20Notes%20Store%20Feedback){ .md-button }
