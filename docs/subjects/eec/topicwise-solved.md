# Electrical and Electronic Circuit (EEC) (510203) — Topic-wise Solved

One model solution for each question type. Learn the type once, then solve every board question of that type by changing only the numbers or conditions. These are model solutions by type, not separate solutions to every listed question.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Chapter 3 → 4 → 6 → 7 → 8 → 2 → 1 → 5

**Downloadable PDFs**

- **All Chapter Board Questions** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-All-Chapter-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-All-Chapter-Questions.pdf){ download="EEC-510203-All-Chapter-Questions.pdf" }
- **Shortcut Basics** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-Shortcut-Basics.pdf){ download="EEC-510203-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (5 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-Topicwise-Solved.pdf){ download="EEC-510203-Topicwise-Solved.pdf" }

---

**How to study:** For each type, understand the Basics first, then learn the Diagram, and finally work through the Solved example yourself and check it. Exam answer order: Definition → Diagram → Working → Formula/Points.

---

## Type 1: Semiconductor Basics (Ch 3)
### Model answer: How n-type and p-type are formed
- When a pentavalent impurity (phosphorus) is added to pure silicon, four electrons form bonds and one remains free. Free electrons are in excess, so it is n-type. Majority carriers are electrons.
- When a trivalent impurity (boron) is added to pure silicon, one place remains vacant; this vacancy is a hole. Holes are in excess, so it is p-type. Majority carriers are holes.
- Doping: adding a controlled amount of impurity to a pure semiconductor.
### Model answer: P-N junction bias
- When the junction is formed, a depletion layer and a barrier voltage develop. For silicon the barrier is about 0.7 V.
- Forward bias: + on the p side, - on the n side. The barrier decreases and current flows.
- Reverse bias: - on the p side, + on the n side. The barrier increases and almost no current flows. Excessive voltage causes breakdown.
### What the diagram must show
- Labels of the p and n sides, the depletion layer, the + and - signs of the battery, and the direction of current.

---

## Type 2: Diode and Rectifier (Ch 4, 5)
### Model answer: Full-wave rectifier
- During the positive half cycle of AC one diode conducts, and during the negative half cycle the other diode conducts.
- Therefore current flows through the load in the same direction during both half cycles. The output is pulsating DC.
- The output frequency is double the input frequency. Ripple is less than in a half-wave rectifier.
- Diagram: transformer, 2 diodes (or 4 diodes in a bridge), load resistor, input-output waveforms.
### Model answer: Clipper vs Clamper
- A clipper cuts off a part of the waveform.
- A clamper shifts the DC level of the waveform while keeping the shape almost the same.
### Special diodes
- LED emits light in forward bias.
- Zener keeps the voltage constant in reverse breakdown and is used in regulators.
- A photovoltaic cell converts light into electricity.
### Solved: Zener regulator logic
- If the input voltage rises, the current through the Zener increases, but the Zener voltage stays constant. The series resistor takes the extra voltage. Therefore the load voltage remains constant.

---

## Type 3: BJT (Ch 6)
### Model answer: How a transistor works as an amplifier
- The emitter-base junction is forward biased and the collector-base junction is reverse biased.
- A small base current controls a large collector current. Therefore a small input signal produces a large output.
- Gain is highest in the CE configuration.
### Solved: Beta from alpha
Given alpha = 0.98. Find beta.
```text
beta = alpha / (1 - alpha)
     = 0.98 / (1 - 0.98)
     = 0.98 / 0.02
     = 49
```
This means that with a base current of 1 mA, the collector current is about 49 mA.
### Formulas
```text
alpha = IC / IE
beta  = IC / IB
IE = IC + IB
```
### Biasing
- The Q point is the DC operating point without any signal.
- The DC load line is the line of all possible Q points of the collector circuit.
- Voltage divider bias is more stable than fixed bias.

---

## Type 4: FET and MOSFET (Ch 7)
### Model answer: How a JFET works
- The gate junction remains reverse biased.
- As gate voltage increases, the depletion layer widens, the channel narrows, and the drain current decreases.
- At the pinch-off voltage the channel closes and the current becomes almost zero.
- At VGS = 0 the current is maximum, IDSS.
### MOSFET
- The gate is insulated, so the input impedance is the highest.
- Enhancement type: no channel exists initially; gate voltage creates the channel.
- Depletion type: a channel exists initially; gate voltage can decrease or increase the current.
### Comparison
- BJT is current controlled; FET is voltage controlled.
- An FET has higher input impedance and lower noise.

---

## Type 5: Feedback and Op-amp (Ch 8)
### Model answer: Advantages of negative feedback
- Gain decreases, but the gain becomes stable.
- Distortion and noise decrease.
- Bandwidth increases.
### Solved: Inverting amplifier gain
Given Rf = 100 kilo-ohm, R1 = 10 kilo-ohm, Vin = 0.5 V.
```text
Av = -Rf / R1 = -100 / 10 = -10
Vo = Av x Vin = -10 x 0.5 = -5 V
```
The minus sign means the output is in opposite phase to the input.
### Formulas
```text
Inverting gain     Av = -Rf / R1
Non-inverting gain Av = 1 + Rf / R1
Voltage follower   Av = 1
```
### Remember
- Ideal op-amp: infinite gain, infinite input impedance, zero output impedance.
- CMRR = differential gain / common-mode gain.
- Slew rate: how fast the output can change, in V/microsecond.
- Virtual ground: the inverting input is at almost zero volts, but it is not a true ground.
- Oscillator: loop gain 1 and phase shift 0 or 360 degrees.

---

## Type 6: Network Theorem (Ch 2)
### Solved: Thevenin example
Circuit: a 12 V source with 4 ohm in series, then 8 ohm from the node to ground. Load RL = 5.33 ohm is connected between the node and ground.
Step 1: Remove the load and find Vth, the voltage across the 8 ohm resistor:
```text
Vth = 12 x 8 / (4 + 8) = 12 x 8 / 12 = 8 V
```
Step 2: Short-circuit the source and find Rth. The 4 ohm and 8 ohm resistors are in parallel:
```text
Rth = (4 x 8) / (4 + 8) = 32 / 12 = 2.67 ohm
```
Step 3: Load current:
```text
IL = Vth / (Rth + RL) = 8 / (2.67 + 5.33) = 8 / 8 = 1 A
```
### Rules
- KCL: current entering a node equals current leaving it.
- KVL: the algebraic sum of voltages around a loop is zero.
- Norton: IN = Vth / Rth and RN = Rth.
- Superposition: keep one source at a time; short-circuit voltage sources and open-circuit current sources.
- Maximum power transfer occurs when RL = Rth.

---

## Type 7: AC Fundamentals (Ch 1)
### Solved: RMS and average values
Given Vm = 311 V.
```text
Vrms = Vm / root 2 = 311 / 1.414 = 220 V
Average (half cycle) = 2Vm / pi = 2 x 311 / 3.1416 = 198 V
Form factor = 220 / 198 = 1.11
```
### Solved: Resonance frequency
Given L = 0.1 H and C = 10 microfarad.
```text
fr = 1 / (2 pi sqrt(LC))
LC = 0.1 x 10 x 10^-6 = 10^-6
sqrt(LC) = 10^-3
fr = 1 / (2 x 3.1416 x 10^-3) = 159 Hz (approx.)
```
At resonance XL = XC, impedance is minimum, and current is maximum.
### Formulas
```text
f = 1 / T
XL = 2 pi f L
XC = 1 / (2 pi f C)
Z = sqrt(R^2 + (XL - XC)^2)
Q = omega L / R
Bandwidth = fr / Q
```

---

## Type 8: Regulated Power Supply (Ch 5)
### Model answer: Block diagram
- Transformer: steps down the AC voltage.
- Rectifier: converts AC into pulsating DC.
- Filter: a capacitor reduces ripple and produces smooth DC.
- Regulator: a Zener diode or IC keeps the voltage constant.
- Load: where the DC voltage is used.
### Remember
- Full-wave is better than half-wave: less ripple and higher efficiency.
- Most of Chapter 5 repeats Chapter 4, so it needs less separate study.

---

## Final points
- Without a diagram, an EEC answer loses marks. Include a circuit or curve in every answer.
- In calculations, write the formula, substitute the values, and give the answer with its unit.
- In comparison questions, write the differences point by point.
