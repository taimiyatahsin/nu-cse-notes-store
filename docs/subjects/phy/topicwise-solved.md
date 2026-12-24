# Physics (510207) — Topic-wise Solved

One model solution for each question type. Learn the type once, then solve every board question of that type by changing only the numbers or conditions. These are model solutions by type, not separate solutions to every listed question.

**Study path:** [Board Questions & Exam Suggestion](board-question-suggestion.md) → [Shortcut Basics](shortcut-basics.md) → [Topic-wise Solved](topicwise-solved.md)

**Suggested study order:** Topic 1 → 2 → 3 → 4

**Downloadable PDFs**

- **All Topic Board Questions** (6 pages, PDF) · [View PDF](../../pdfs/semester-1/physics/Physics-510207-All-Topic-Questions.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/physics/Physics-510207-All-Topic-Questions.pdf){ download="Physics-510207-All-Topic-Questions.pdf" }
- **Shortcut Basics** (5 pages, PDF) · [View PDF](../../pdfs/semester-1/physics/Physics-510207-Shortcut-Basics.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/physics/Physics-510207-Shortcut-Basics.pdf){ download="Physics-510207-Shortcut-Basics.pdf" }
- **Topic-wise Solved** (4 pages, PDF) · [View PDF](../../pdfs/semester-1/physics/Physics-510207-Topicwise-Solved.pdf){ target="_blank" } · [Download PDF](../../pdfs/semester-1/physics/Physics-510207-Topicwise-Solved.pdf){ download="Physics-510207-Topicwise-Solved.pdf" }

---

**How to study:** first the definition, then the diagram, then the derivation or calculation. In a calculation, write the formula, substitute the values, and give the answer with its unit.

---

## Type 1: Gauss's Law and Coulomb's Law
### Model: Coulomb's law from Gauss's law
Step 1: Consider a spherical Gaussian surface of radius r centred on the charge q.
Step 2: E has the same magnitude everywhere on the surface and points outward, so the total flux is E x 4 pi r^2.
Step 3: By Gauss's law, the flux equals q / epsilon0.
```text
E x 4 pi r^2 = q / epsilon0
E = q / (4 pi epsilon0 r^2)
```
Step 4: If a charge q0 is placed at that point, the force on it is F = q0 E.
```text
F = (1 / 4 pi epsilon0) x q q0 / r^2
```
This is Coulomb's law.
### Model: Field of a line charge
For an infinite line charge of linear density lambda, using a cylindrical Gaussian surface:
```text
E x 2 pi r L = lambda L / epsilon0
E = lambda / (2 pi epsilon0 r)
```

---

## Type 2: Potential and Dipole
### Model: Potential of a point charge
The work done in bringing a unit charge from infinity to a distance r is:
```text
V = (1 / 4 pi epsilon0) x q / r
```
Relation between potential and field: E = -dV/dr.
### Model: Dipole in a uniform field
- Torque tau = p E sin theta, which tends to rotate the dipole towards the field direction.
- Potential energy U = -p E cos theta.
- At theta = 0 the energy is minimum and the position is stable.

---

## Type 3: Capacitor
### Solved: Combination (book Q63 type)
4 microF and 3 microF in series, with 2 microF in parallel with the combination.
```text
Series: 1/Cs = 1/4 + 1/3 = 7/12
Cs = 12/7 = 1.71 microF
Parallel: Ceq = 1.71 + 2 = 3.71 microF
```
### Solved: Capacitance of the Earth
R = 6400 km = 6.4 x 10^6 m.
```text
C = 4 pi epsilon0 R
  = 4 x 3.1416 x 8.854 x 10^-12 x 6.4 x 10^6
  = 7.1 x 10^-4 F = 710 microF (approx.)
```
### Model: Energy stored
Work is needed to charge a capacitor. The average voltage during charging is V/2, so:
```text
U = Q x V/2 = (1/2) C V^2
```
### Solved: Surface potential of a gold nucleus
Z = 79, r = 6.6 x 10^-15 m.
```text
V = (1 / 4 pi epsilon0) x Z e / r
  = 9 x 10^9 x 79 x 1.6 x 10^-19 / (6.6 x 10^-15)
  = 1.7 x 10^7 V (approx.)
```

---

## Type 4: Circuit and Measurement
### Model: Wheatstone bridge
- Four resistances P, Q, R and S are arranged as a bridge, with a galvanometer in the middle.
- At balance, no current flows through the galvanometer.
- Then P/Q = R/S, so the unknown resistance is R = S x P/Q.
### Model: Ammeter and voltmeter from a galvanometer
- Ammeter: a small shunt resistance in parallel, so most of the current passes through the shunt.
- Voltmeter: a large resistance in series, so the current remains small.
### Remember
- In series the current is the same; in parallel the voltage is the same.
- EMF is the energy supplied by the source; potential difference is the voltage between two points.

---

## Type 5: Magnetic Field and Force
### Model: Force between parallel conductors
- The field of the first wire at the position of the second is B = mu0 I1 / (2 pi d).
- The force on the second wire is F = I2 L B.
```text
F/L = mu0 I1 I2 / (2 pi d)
```
- Currents in the same direction attract; currents in opposite directions repel. The definition of the ampere comes from this result.
### Model: Field of a solenoid
By Ampere's law:
```text
B = mu0 n I
```
Here n is the number of turns per metre. The field inside is uniform and outside it is nearly zero.
### Model: Field at the centre of a circular coil
```text
B = mu0 N I / (2 R)
```

---

## Type 6: Induction and Inductance
### Model: Faraday and Lenz
- Induced emf e = -dPhi/dt.
- The minus sign expresses Lenz's law: the induced current opposes the change in flux.
### Solved: Self inductance of an iron ring (book type)
Mean diameter 30 cm, so mean length l = pi x 0.30 = 0.94 m. Cross section 2 cm x 2 cm = 4 x 10^-4 m^2. N = 400, mu_r = 800.
```text
L = mu0 mu_r N^2 A / l
  = 4 pi x 10^-7 x 800 x 400^2 x 4 x 10^-4 / 0.94
  = 0.068 H (approx.)
```
### Model: RC charging
```text
q = q0 (1 - e^(-t/RC))
```
After a time equal to the time constant RC, the charge reaches about 63 percent of its final value.

---

## Type 7: Magnetic Materials
### Differences
- Diamagnetic: weakly repelled, small negative susceptibility. Examples: bismuth, copper.
- Paramagnetic: weakly attracted, small positive susceptibility. Example: aluminium.
- Ferromagnetic: strongly attracted, can become a magnet, and shows hysteresis. Examples: iron, nickel.
### Hysteresis
- The area of the B-H loop equals the energy loss per cycle.
- Transformer cores use material with a narrow loop so that the loss is small.
### Eddy current
- A circulating current induced in a conductor by a changing field; energy is lost as heat.
- A laminated core is used to reduce it.

---

## Final notes
- A derivation without a figure and steps earns fewer marks.
- Always give the unit in a calculation: N, V, F, T, H.
- Learn the formulas of Topic 1 by understanding them rather than memorising them; many questions are variations of these.
