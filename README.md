# ⚡ Distributed Approximate Query Engine (AQP)
**Womentechies WT' 26 Submission | Problem Statement 1: High-Speed Analytical Insights**

![Main Query Engine Dashboard](<img width="940" height="440" alt="image" src="https://github.com/user-attachments/assets/6e64b746-680a-43db-9b18-5d48fee21f50" />)

Traditional query engines are designed to return exact answers, scanning terabytes of raw data and taking minutes or hours. However, in exploratory analytics, business users often prioritize speed over 100% precision. 

This project is a high-performance, distributed **Approximate Query Engine** that delivers analytical insights **up to 30x faster** than traditional engines. By intelligently sampling data and applying advanced statistical bias corrections, it provides instantaneous results with strict mathematical error guarantees (95% Confidence Intervals).

---

## 🚀 Key Features & Hackathon Deliverables

### 1. Side-by-Side Comparison UI (Brownie Point)
Features a premium, dark-mode React dashboard that runs both exact and approximate queries simultaneously. 

![Comparison UI showing execution times](<img width="940" height="367" alt="image" src="https://github.com/user-attachments/assets/1ee8cf00-7121-4dbd-9022-0262a910667d" />)

It visually compares:
* **Estimated vs. Exact Result**
* **Execution Time (e.g., 0.06s vs 1.58s)**
* **Calculated Speedup Multiplier**

### 2. Tunable Accuracy Contract (HAC) (Brownie Point)
Users are not locked into a single speed. The UI features a **Configurable Trade-off Slider**, allowing users to set a specific High-Level Accuracy Contract (e.g., 87%). The engine dynamically adjusts the sampling rate to meet this target, allowing users to seamlessly trade execution time for precision.

![Dataset Upload Slider](<img width="940" height="447" alt="image" src="https://github.com/user-attachments/assets/a4f95f06-50a1-4314-ad44-9a097e7dc453" />)

### 3. Interactive Benchmarks (Deliverable 3)
Includes a dedicated "Benchmarks" tab mapping out the exponential relationship between execution time and accuracy targets, proving the efficiency of the sampling algorithms.

![Benchmarks and Speed vs Accuracy Graph](<img width="940" height="444" alt="image" src="https://github.com/user-attachments/assets/f345d851-966c-41d9-8a09-01090c97fcaa" />)

### 4. Lightning-Fast Analytical Queries (Deliverable 1 & 2)
Supports core SQL-like aggregations (`SUM`, `COUNT`, `AVG`, `GROUP BY`) over massive datasets. Bypasses full table scans to deliver results exponentially faster.

---

## 🛠️ Tech Stack & Distributed Architecture

This project is built using a modern, polyglot microservices architecture designed for maximum performance and safety.


* **Frontend:** React.js + Tailwind CSS (Vite)
* **Coordinator Node:** Java (Maven) - Handles request routing, sampling logic, and statistical error bounding.
* **Executor Node:** Rust (Cargo) - Provides memory-safe, blazing-fast raw data processing and aggregation.
* **Infrastructure:** Docker & Kubernetes (`k8s-setup.yaml`) for seamless orchestration and infinite scalability.
* **Communication:** gRPC / Protocol Buffers (`query_engine.proto`) for lightning-fast, typed communication between the Java and Rust microservices.

---

## 🧠 Mathematical Architecture (Deliverable 4)

To guarantee accuracy without scanning the full dataset, the engine implements several advanced statistical techniques:

* **The Scaled Plug-In Approach (Horvitz-Thompson Estimator):** Aggregate functions are modified to account for sampling weights. If 10% of the data is sampled, a `SUM` query intelligently scales the sample sum by a factor of 10.
* **Stratified Sampling for `GROUP BY` Safety:** Prevents the "subset error" where rare categories disappear from random samples. By grouping tuples before sampling, the engine guarantees every categorical group is represented in the final result.
* **Non-Parametric Bootstrap Bias Correction:** The standard plug-in approach can naturally produce biased estimates. Our engine simulates drawing hundreds of resamples to calculate its own statistical bias, subtracting it from the final number to pull the approximation remarkably close to the exact answer.
* **Finite Population Variance:** Calculates standard error using closed-form analytical formulas tailored for sampling without replacement, providing the user with a strict 95% Confidence Interval (e.g., `± 4.69`).

---

## ⚙️ Quick Start Guide

### Prerequisites
* Docker & Docker Compose
* Node.js (for local frontend development)

### Running the Engine
1. Clone the repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
   cd YOUR_REPO_NAME
