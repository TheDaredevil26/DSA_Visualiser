## Merge Sort Visualizer

A high-fidelity, interactive tool designed to visualize the **Divide and Conquer** mechanics of the Merge Sort algorithm. This project implements a clean separation of concerns between algorithmic logic and the animation engine, ensuring a smooth and educational user experience.

---

### ## Core Features

* **Dual Input Modes:** Generate random data or input specific numerical sets (e.g., `10, 50, 20, 80`) to test specific edge cases.
* **Real-Time Numerical Tracking:** Every bar displays its value dynamically, updating instantly during the overwrite phase.
* **Phase Visualization:**
* **Divide:** Highlights the current sub-array being processed in **yellow**.
* **Compare:** Highlights the two elements being evaluated in **red**.
* **Overwrite:** Highlights the movement of elements back into the main array in **green**.


* **Asynchronous Control:** Uses an instruction queue and `async/await` to ensure animations remain sequential and the UI remains responsive.

---

### ## Technical Architecture

The application is built using a **Virtual Sorting** approach to prevent UI lag and maintain logical purity.

#### 1. The Virtual Sort

Instead of manipulating the DOM inside the recursive function, the `mergeSort()` function acts as a "producer." It executes the logic on a copy of the data and populates an `animationQueue` with metadata about every operation:

* `type`: (DIVIDE, COMPARE, or OVERWRITE)
* `payload`: (indices and values)
* `message`: (contextual explanation for the UI)

#### 2. The Animation Controller

The `animate()` function acts as a "consumer." It iterates through the queue, applying CSS transitions and DOM updates based on the current speed setting. This ensures the visualization is a faithful representation of the algorithm's recursive path.

---

### ## Complexities Explained

The visualizer reinforces the mathematical foundations of the algorithm:

* **Recurrence Relation:** $T(n) = 2T(n/2) + O(n)$
* The $2T(n/2)$ represents the recursive split into two halves.
* The $O(n)$ represents the linear time required to merge those halves.


* **Time Complexity:** $O(n \log n)$ — This remains consistent regardless of whether the input is sorted, reverse-sorted, or random.
* **Space Complexity:** $O(n)$ — Temporary arrays are required during the merge step to hold the sorted values before they are written back to the original array.

---

### ## File Structure

* `index.html`: Defines the semantic structure, control panel, and the visualizer stage.
* `style.css`: Handles the responsive grid layout, bar transitions, and theme-specific color variables.
* `script.js`: Contains the algorithm logic, DOM manipulation, and the asynchronous animation engine.

---
