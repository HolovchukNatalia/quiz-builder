# Quiz Builder Full-Stack Application

This project implements a full-stack Quiz Builder application, allowing users to create, view, and manage custom quizzes with various question types.

The application is split into two main parts:
1.  **`backend/`**: A Node.js API built with **Express.js** and **TypeScript**.
2.  **`frontend/`**: A client application built with **Next.js** and **React**.
3.  **Database**: **MongoDB** (via **Mongoose**). You can use **MongoDB Atlas** for cloud hosting.

---

## Getting Started

Follow these steps to set up and run the entire application locally.

### Prerequisites

You will need the following installed on your system:

* **Node.js** (LTS version, e.g., 18 or 20)
* **npm** or **yarn** (npm is used in the instructions below)
* **MongoDB Atlas** account (or local MongoDB installation)

---

### 1. Database Setup (MongoDB)

This project uses **MongoDB** for data storage.

#### 1.1 Configure Environment Variables (Backend)

1.  Navigate to the `backend/` directory.
2.  Create a file named `.env` in the `backend/` root:

    ```bash
    # backend/.env
    PORT=5000
    MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/quiz-builder
    NODE_ENV=development
    ```

    Replace `<username>` and `<password>` with your MongoDB Atlas credentials.  
    *Do not commit this file.*

---

### 2. Running the Backend API

The backend API will run on port `5000` (or another configured port).

1.  In the `backend/` directory, install the dependencies:

    ```bash
    cd backend
    npm install
    ```

2.  Start the server:

    ```bash
    # Runs in development mode with hot-reload
    npm run dev
    ```

3.  The API should now be running at **`http://localhost:5001`**.

---

### 3. Running the Frontend Application

The frontend application (Next.js) will communicate with the backend API.

#### 3.1 Configure Environment Variables

1.  Navigate to the `frontend/` directory.
2.  Create a file named `.env.local` in the `frontend/` root:

    ```bash
    # frontend/.env.local
    NEXT_PUBLIC_API_BASE_URL=http://localhost:5001
    ```

    *Do not commit this file.*

#### 3.2 Install Dependencies and Start the App

1.  In the `frontend/` directory, install dependencies:

    ```bash
    cd frontend
    npm install
    ```

2.  Start the Next.js development server:

    ```bash
    npm run dev
    ```

3.  The application should now be accessible at **`http://localhost:3001`**.

---

## 🧪 Creating a Sample Quiz

Once both the frontend and backend are running, you can create a sample quiz:

1.  Open your browser and navigate to [http://localhost:3001](http://localhost:3001).
2.  Click on **"Create New Quiz"**.
3.  Fill in quiz details:
    * **Title:** "General Knowledge Test"
    * **Description:** "A short sample quiz."
4.  Add questions:
    * **Boolean:** "Is the Earth round?" → (Answer: True)
    * **Input:** "What is the capital of France?" → (Answer: Paris)
    * **Checkbox:** "Which of these are programming languages?" → (JavaScript, Python, C++)
5.  Click **"Submit Quiz"**.
6.  Navigate to **"View All Quizzes"** to see it in the list.

---

## Project Structure

quiz-builder/
│── backend/ # Express + TypeScript + MongoDB API
│── frontend/ # Next.js + React + Tailwind CSS
│── README.md # Project documentation

