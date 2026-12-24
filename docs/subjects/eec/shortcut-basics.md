# Electrical and Electronic Circuit (EEC) (510203) — Shortcut Basics

A shortcut revision note that clears the basics of every chapter/topic before you attempt board questions. Read it on this page, or download the PDF version below.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Chapter 3 → 4 → 6 → 7 → 8 → 2 → 1 → 5

**Downloadable PDFs**

- **All Chapter Board Questions** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-All-Chapter-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-All-Chapter-Questions.pdf){ download="EEC-510203-All-Chapter-Questions.pdf" }
- **Shortcut Basics** (8 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-Shortcut-Basics.pdf){ download="EEC-510203-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (5 pages, PDF) · [View PDF](../../pdfs/semester-1/eec/EEC-510203-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/eec/EEC-510203-Topicwise-Solved.pdf){ download="EEC-510203-Topicwise-Solved.pdf" }

---

**Study order:** Ch 3 → 4 → 6 → 7 → 8 → 2 → 1 → 5

**How to use:** In each chapter, read the Basics first, then learn the Formula/Diagram, and finally solve the Must-do questions. An EEC answer means: Definition → Diagram/Circuit → Working principle → Formula/Characteristics.

**Diagram rule:** In a circuit diagram, always label the components, mark the + and - signs, and show the direction of current. In a characteristic curve, label the axes and their units.

---

## Chapter 3: Introduction to Semiconductors
### Basics
- Conductor: current flows easily; the valence band and conduction band overlap. Example: copper.
- Insulator: current does not flow; the band gap is very large.
- Semiconductor: conductivity between a conductor and an insulator; the band gap is small. Examples: silicon, germanium. Conductivity increases with temperature.
- Intrinsic semiconductor: a pure semiconductor in which the number of electrons equals the number of holes.
- Extrinsic semiconductor: produced by doping. Doping means adding impurity deliberately in a controlled amount.
- n-type: adding a pentavalent impurity (phosphorus, arsenic) gives excess free electrons. Majority carriers are electrons.
- p-type: adding a trivalent impurity (boron, aluminium) gives excess holes. Majority carriers are holes.
- P-N junction: formed when p-type and n-type materials are joined together.
- Depletion layer: the region near the junction that has no free carriers. The barrier voltage develops here.
- Barrier voltage: about 0.7 V for silicon and about 0.3 V for germanium.
- Forward bias: + on the p side, - on the n side. The barrier decreases and current flows.
- Reverse bias: - on the p side, + on the n side. The barrier increases and almost no current flows. Excessive voltage causes breakdown.
- As temperature rises, the resistance of a semiconductor decreases because the number of free carriers increases.
### Exam lines
- A semiconductor is a material whose conductivity lies between that of a conductor and an insulator, and increases with temperature.
- Doping is the process of adding a controlled amount of impurity to a pure semiconductor to increase its conductivity.
### Must-do
- Q4 production of n-type/p-type, Q12 P-N junction bias, Q2 temperature effect
- Q13 energy band classification, Q6 V-I characteristics, Q8 intrinsic/extrinsic, Q9 doping

---

## Chapter 4: Semiconductor Diodes and Special Purpose Diodes
### Basics
- Diode: allows current in one direction and blocks it in the opposite direction.
- Breakdown voltage: the reverse voltage at which the current suddenly increases.
- Knee / cut-in voltage: the forward voltage from which the current starts to increase rapidly.
- Peak inverse voltage (PIV): the maximum reverse voltage a diode can withstand.
- Ideal diode: zero resistance in forward bias and infinite resistance in reverse bias. This does not occur in practice.
- Rectifier: converts AC to DC. Half-wave uses half the cycle. Full-wave uses the whole cycle, so it is better.
- Clipper: cuts off a part of the waveform.
- Clamper: shifts the DC level of the waveform up or down while keeping the shape almost the same.
- LED: emits light in forward bias. Photovoltaic cell: converts light into electricity.
- Zener diode: operates in reverse breakdown and keeps the voltage constant.
### Formulas to remember
- Half-wave rectifier output frequency = input frequency.
- Full-wave rectifier output frequency = 2 x input frequency.
- Full-wave has less ripple and higher efficiency.
### Must-do
- Q12/Q13 half-wave/full-wave rectifier, Q14/Q15 LED, Q6 diode I-V characteristics
- Q19/Q20 clipper-clamper, Q17 barrier voltage, Q1 diode terms

---

## Chapter 6: Bipolar Junction Transistors
### Basics
- Transistor: a small signal controls a large current. It works as an amplifier and as a switch.
- A BJT has 3 parts: emitter (sends carriers), base (controls, thin), collector (collects carriers).
- n-p-n: emitter and collector are n-type, base is p-type. p-n-p is the reverse.
- Amplification occurs when the emitter-base junction is forward biased and the collector-base junction is reverse biased.
- Alpha: alpha = IC / IE. Beta: beta = IC / IB. Relation: beta = alpha / (1 - alpha).
- IE = IC + IB.
- Common emitter (CE): input at the base, output at the collector. Gain is the highest, so it is used most.
- Common base (CB): input at the emitter, output at the collector. Current gain is less than 1.
- Common collector (CC): emitter follower, voltage gain about 1, used for impedance matching.
- Biasing: keeping the transistor at the correct operating point. Otherwise the signal is distorted.
- Q point / operating point: the DC voltage-current point without any signal.
- DC load line: the line of all possible Q points of the collector circuit.
- Fixed bias: bias through a base resistor. Voltage divider bias: bias divided by two resistors, more stable.
### Formulas
```text
alpha = IC / IE
beta  = IC / IB
beta  = alpha / (1 - alpha)
IE = IC + IB
```
### Must-do
- Q17 transistor as amplifier, Q5 alpha-beta relation, Q4 CE output characteristics
- Q1 BJT working principle, Q11 CB vs CE comparison, Q8 DC load line, Q19/Q24 Q point, Q27 transistor as switch

---

## Chapter 7: Field Effect Transistors
### Basics
- FET: current is controlled by voltage. A BJT is controlled by current.
- The input impedance of an FET is very high because almost no current flows into the gate.
- JFET: the gate junction remains reverse biased. As gate voltage increases, the channel narrows and current decreases.
- Pinch-off voltage: the gate voltage at which the channel closes and the current becomes almost zero.
- IDSS: the maximum drain current when VGS = 0.
- MOSFET: the gate is insulated, so the input impedance is even higher.
- Enhancement MOSFET: no channel exists initially; gate voltage creates the channel.
- Depletion MOSFET: a channel exists initially; gate voltage can decrease or increase the current. It can work in both modes.
- FET advantages: high input impedance, low noise, small size, good as a switch.
### Comparison shortcut
- BJT: current controlled, low input impedance, high gain.
- FET: voltage controlled, high input impedance, low noise.
- MOSFET: insulated gate, used most in digital circuits.
### Must-do
- Q11 JFET construction/operation, Q24 N-channel JFET, Q25 P-channel JFET
- Q26/Q27 enhancement MOSFET, Q28 depletion MOSFET, Q1/Q23 BJT-FET comparison, Q12 pinch-off voltage

---

## Chapter 8: Feedback Techniques and Op-amps
### Basics
- Feedback: returning a part of the output to the input.
- Negative feedback: the output acts against the input. Gain decreases, but distortion and noise decrease, bandwidth increases, and gain becomes stable.
- Positive feedback: the output assists the input. It is needed to build an oscillator.
- Oscillator condition: loop gain = 1 and total phase shift = 0 or 360 degrees. This is the Barkhausen criterion.
- Op-amp: a high-gain differential amplifier available as an IC.
- Ideal op-amp: infinite voltage gain, infinite input impedance, zero output impedance, infinite bandwidth, infinite CMRR.
- CMRR: differential gain / common-mode gain. Higher is better.
- Slew rate: the maximum rate at which the output voltage can change. Unit: V/microsecond.
- Virtual ground: the inverting input voltage is almost zero, but it is not a true ground.
- Inverting amplifier: output is in opposite phase, gain = -Rf / R1.
- Non-inverting amplifier: output is in the same phase, gain = 1 + Rf / R1.
- Voltage follower: gain = 1, works as a buffer.
- Summing amplifier: adds several inputs and gives the output.
- Integrator: output is the integral of the input. Differentiator: output is the derivative of the input.
- Active filter: a filter built with an op-amp. Low-pass passes low frequencies, high-pass passes high frequencies, band-pass passes middle frequencies.
### Formulas
```text
Inverting gain     Av = -Rf / R1
Non-inverting gain Av = 1 + Rf / R1
Summing output     Vo = -Rf (V1/R1 + V2/R2 + ...)
CMRR = differential gain / common-mode gain
```
### Must-do
- Q15 ideal op-amp characteristics, Q16 CMRR, Q17 slew rate, Q18 virtual ground
- Q26 summing amplifier, Q28 gain calculation, Q1 feedback, Q5 negative feedback advantages, Q31 gain stability
### Common errors
- The book prints "silent features"; the correct term is "salient features".
- It is not "optional amplifier"; it is "operational amplifier".
- With a gain of -100 and a 1 V input, the ideal output is -100 V, but in practice an op-amp cannot deliver this because of saturation.

---

## Chapter 2: Network Theorem
### Basics
- KCL: the sum of currents entering a node equals the sum of currents leaving it. The algebraic sum is zero.
- KVL: the algebraic sum of all voltages around a closed loop is zero.
- Thevenin theorem: any linear circuit can be represented by a voltage source Vth in series with a resistance Rth.
- Norton theorem: a circuit can be represented by a current source IN in parallel with a resistance RN. RN = Rth and IN = Vth / Rth.
- Superposition: keep one source at a time, short-circuit the other voltage sources and open-circuit the other current sources, calculate, and finally add the results.
- Maximum power transfer: maximum power is delivered to the load when the load resistance equals the Thevenin resistance.
- Delta/Star transformation: converting a delta network into a star network, or a star into a delta.
### Problem-solving order
- Thevenin: remove the load and find Vth, turn off the sources and find Rth, then load current = Vth / (Rth + RL).
- Norton: short-circuit the load and find IN, find RN, then use the current divider to find the load current.
- Superposition: calculate separately for each source, then add or subtract carefully, watching the directions.
### Must-do
- Q1 KCL, Q2 KVL, Q6 how to Thevenize, Q8 superposition
- Practice one problem each of Thevenin, Norton, and Superposition

---

## Chapter 1: AC Fundamentals
### Basics
- AC: current whose direction and magnitude change with time.
- Frequency: the number of cycles per second. Unit: hertz (Hz). f = 1 / T.
- Time period: the time needed to complete one cycle. T = 1 / f.
- Amplitude: the maximum value, Vm or Im.
- Phase: the state of a waveform. Phase difference: how much one waveform leads or lags another.
- RMS value: the AC value that produces the same heating effect as DC. Vrms = Vm / root 2.
- Average value: 2Vm / pi for a half cycle. The average over a full cycle is zero.
- Form factor: RMS value / average value. For a sine wave it is 1.11.
- Power factor: cos phi, real power / apparent power.
- Q factor: the quality of a coil, Q = omega L / R.
- Resonance: in a series RLC circuit, when XL = XC the current is maximum.
### Formulas
```text
f = 1 / T
omega = 2 pi f
XL = omega L
XC = 1 / (omega C)
Z = sqrt(R^2 + (XL - XC)^2)
Resonant frequency fr = 1 / (2 pi sqrt(LC))
Bandwidth = fr / Q
```
### Must-do
- Q17 RLC resonance, Q24 resonant frequency derivation, Q18 average value
- Q6 form factor, Q12 power factor/Q factor, Q19 voltage divider, Q26 current divider, Q27 linear/non-linear circuit

---

## Chapter 5: Regulated Power Supply
### Basics
- Regulated power supply: keeps the output voltage constant even if the input or the load changes.
- Block order: Transformer → Rectifier → Filter → Voltage regulator → Load.
- Transformer: steps the AC voltage down or up.
- Rectifier: converts AC into pulsating DC.
- Filter: a capacitor reduces ripple and smooths the DC.
- Regulator: a Zener diode or IC keeps the voltage constant.
- Zener regulator: in reverse breakdown the Zener voltage stays constant. The series resistor takes the extra current.
- Full-wave rectifier is better than half-wave: less ripple, higher efficiency, double output frequency.
### Must-do
- Zener diode as voltage regulator, Zener characteristics
- Advantages of the full-wave rectifier. Most of the rest repeats Chapter 4.

---

## Duplicate topics: study once, cover many questions
- P-N junction, depletion, barrier: Ch 3, 4
- Diode V-I, forward/reverse bias: Ch 3, 4
- Rectifier: Ch 4, 5
- Clipper/clamper: Ch 3, 4, 5
- LED: Ch 4, 5
- Ideal diode, cut-in, breakdown: Ch 4, 5
- Transistor biasing: Ch 3, 6
- BJT vs FET: Ch 6, 7
- Transistor/FET as switch: Ch 6, 7

## Final revision
- Diagrams: rectifier, clipper, clamper, Zener regulator, voltage divider bias, JFET, MOSFET, op-amp circuits
- Curves: diode V-I, BJT input/output, JFET transfer, resonance curve
- Formulas: RMS/average/form factor, resonance, impedance, alpha-beta, op-amp gain
- Calculations: Thevenin, Norton, Superposition, equivalent resistance, op-amp gain
- Comparisons: series/parallel, n-type/p-type, LED/Zener, CB/CE, BJT/FET/MOSFET, positive/negative feedback
