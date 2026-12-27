# 🏥 MedConnect

**MedConnect** is an interactive, mobile-friendly educational web application designed for medical university and college students. It serves as a comprehensive digital portal to master essential nursing competencies, test medical knowledge under time constraints, and access vital regulatory documents.

Originally built as a vanilla JS beta, alpha version has been **completely re-engineered from the ground up using React** to achieve high performance, modular architecture, and a seamless app-like user experience.

---

## 🚀 Tech Stack & Architecture

The project follows a modern client-server architecture, splitting frontend user experience from development-stage services.

### Frontend (SPA)
* **Core Framework:** `React.js`
* **Routing:** `React Router` (Client-side routing, protected routes, and dynamic navigation)
* **Build Tool:** `Vite` (for production bundling)
* **Styling:** `Tailwind CSS`
* **Markups & Design:** `Semantic HTML5`, `CSS3` (Flexbox/Grid layouts), responsive UI patterns, and cross-browser compatibility.

### Backend & Dev Services
* **Runtime Environment:** `Node.js`
* **Mock Backend & Automation:** `Python` + `FastAPI` (Service layer serving local development configurations, data simulation, and staging API endpoints)

---

## 🌟 Key Features

* 📚 **Imperative Guidelines & Manuals:** Well-structured, componentized step-by-step algorithms for medical procedures grouped logically by modules.
* ⏱️ **Asynchronous Timed Testing:** React-driven mock exams featuring optimized state-controlled countdowns.
* 🧩 **Clinical Case Studies (Situational Tasks):** Interactive practical scenarios designed to develop critical clinical thinking and decision-making skills.
* 📜 **Regulatory Documents Hub:** Instant view and download access to official medical regulations and sanitary guidelines (e.g., SanPiN documents) in PDF format.
* ⚡ **Integrated Interactive Modules:** Fully implemented core platform services, including a real-time Competitions engine and a secure Peer-to-Peer Chat system, implemented in accordance with modern standards of efficiency and personal data security.
* 📱 **Fluid Responsive Layouts:** Fully optimized for seamless presentation across diverse screen sizes, from compact mobile devices (iOS/Android) to high-resolution desktop monitors.
* 🌐 **Cross-Browser Accessibility:** Engineered and tested to deliver identical performance and visual fidelity on Chrome, Safari, Firefox, and Edge browsers.

---

## 🛠️ Installation & Local Development

To spin up the project locally in development mode, follow these steps:

### Prerequisites
Make sure you have **Node.js (v18+)** and **Python 3.8+** installed on your system.

### 1. Clone the Repository
```bash
git clone https://github.com/artyom-smith/medconnect.git
cd medconnect
```

### 2. Frontend Setup (React + Vite)
Navigate to the `frontend` directory and install dependencies:
```bash
cd frontend
npm install
```

*(Optional)* By default, the app connects to the staging API. To point the frontend to your local FastAPI server on port `3002`, create a `.env.local` file inside the `frontend/` directory:
```env
VITE_API_URL=http://localhost:3002
```

### 3. Backend Setup (Python FastAPI)
Navigate to the `backend` directory, create a virtual environment, and install the required packages:
```bash
cd ../backend
python -m venv virt-env

# Activate virtual environment (Windows):
virt-env\Scripts\activate
# Or on macOS/Linux:
# source virt-env/bin/activate

pip install -r requirements.txt
```

### 4. Running the Servers

* **Quick Launch (Windows):** Simply double-click `start-backend.bat` and `start-frontend.bat` in the root directory.
* **Manual Launch (Terminal):**
  * **Backend** (runs on `http://localhost:3002`):
    ```bash
    cd backend
    uvicorn main:app --reload --port 3002
    ```
  * **Frontend** (runs on `http://localhost:3000/medconnect/`):
    ```bash
    cd frontend
    npm run dev
    ```

---

## 🗺️ Future Roadmap

- [ ] **Feature-Based Architecture Refactoring:** Restructure the `src/` directory using a feature-sliced / colocated approach (grouping page-specific subcomponents alongside their parent views) to improve maintainability and scalability.
- [ ] **TypeScript Migration (`.tsx`):** Gradually migrate the codebase from JSX to strict TypeScript to enforce end-to-end type safety across clinical case JSON schemas, API responses, and component props.
- [ ] **Full Staging Integration:** Migrate the lightweight Python FastAPI server into a production-ready cloud backend.
- [ ] **PWA Support:** Convert the interface into a true Progressive Web App (PWA) using Vite plugins for offline capability.
- [ ] **Global Leaderboards:** Implement WebSocket connections for real-time peer-to-peer chat modules and competitive quizzes.

---

## 👥 Authors & Credits

* **Front-end & Server-side Development:** [Artyom Kuznetsov](https://artyom-smith.github.io)
* **UI/UX Design:** Polina Zhigalova
