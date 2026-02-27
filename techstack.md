# Tech Stack Documentation: The Checklist Co.

This document outlines the complete technology stack used to build the two main components of the application: the **Frontend** (`checklistfrontend`) and the **Backend** (`server`).

---

## 🎨 Frontend Stack (`checklistfrontend`)

The frontend is a modern, responsive Single Page Application (SPA) built for high performance and excellent developer experience.

### Core Architecture
* **Framework:** React (v18)
* **Build Tool:** Vite (with SWC plugin for extremely fast compilation)
* **Language:** TypeScript
* **Routing:** React Router DOM (v6)

### UI & Styling
* **Styling Engine:** Tailwind CSS
* **UI Component Library:** Radix UI Primitives (commonly used as part of Shadcn UI). This provides accessible, unstyled foundation components (Dialogs, Menus, Accordions, etc.).
* **Icons:** Lucide React
* **Animations:** `tailwindcss-animate`
* **Theme Management:** `next-themes` (for light/dark mode switching)
* **Data Visualization:** Recharts (for charts and dashboards)
* **Notifications:** Sonner (for modern toast notifications)

### Data Fetching & State
* **Async State Management:** TanStack React Query (v5). Used for fetching, caching, synchronizing, and updating server state.

### Forms & Validation
* **Form Handling:** React Hook Form
* **Schema Validation:** Zod
* **Integration:** `@hookform/resolvers` (connects Zod validation directly to React Hook Form)

### Other Utilities
* **Date Manipulation:** `date-fns`
* **Carousels:** `embla-carousel-react`
* **OTP Inputs:** `input-otp`

---

## ⚙️ Backend Stack (`server`)

The backend is a robust RESTful API designed with security and scalability in mind.

### Core Architecture
* **Runtime:** Node.js
* **Framework:** Express.js
* **Language:** TypeScript (run via `tsx` during development)

### Database & ORM
* **ORM (Object-Relational Mapping):** Prisma. Used for database schema modeling, migrations (`db:migrate`), and type-safe database queries.

### Security & Authentication
* **Authentication:** JSON Web Tokens (JWT) via `jsonwebtoken`
* **Password Hashing:** `bcryptjs`
* **Security Headers:** `helmet` (protects against common web vulnerabilities)
* **Rate Limiting:** `express-rate-limit` (prevents brute-force/DDoS attacks)
* **CORS:** `cors` (manages cross-origin requests from the frontend)

### Infrastructure & Features
* **File Uploads:** Multer (handles `multipart/form-data` for uploading files/images)
* **Email Services:** Nodemailer (for sending transactional emails like password resets or notifications)
* **Environment Variables:** `dotenv`
* **Schema Validation:** Zod (validates incoming request payloads for strict type safety before processing)
* **Async Error Handling:** `express-async-errors` (simplifies error handling in async Express route handlers)

---

## 🔗 How Everything is Connected

### 1. Client-Server Communication
The **React Frontend** acts as the client and consumes the **Express Backend** API via HTTP requests. 
* **Data Fetching:** The frontend uses **React Query** to make API calls to the Express endpoints. React Query handles caching, background refetching, and loading states automatically.
* **CORS:** The backend uses the `cors` middleware to explicitly allow the Vite development server (or production frontend URL) to make requests to it safely.

### 2. Authentication Flow
* When a user logs in via the React frontend, the Express backend verifies the credentials (using `bcryptjs` against the Prisma database).
* If successful, the backend generates a **JWT** and sends it back to the client.
* The frontend stores this JWT (usually in memory, local storage, or cookies) and attaches it to the `Authorization` header of subsequent API requests.
* The backend verifies this token on protected routes to grant access to secure data.

### 3. Shared Mental Models (Zod & TypeScript)
Both the frontend and backend utilize **Zod** and **TypeScript**. 
* The backend uses Zod to validate incoming API requests (e.g., ensuring an email is valid and a password is strong).
* The frontend uses Zod with React Hook Form to validate user input *before* the request is even sent. 
* This provides a unified validation language across the entire stack.

### 4. Database Layer
* The Express server does not talk to the database with raw SQL. Instead, it uses **Prisma Client**.
* Prisma provides a strictly typed API to perform CRUD (Create, Read, Update, Delete) operations, making the backend robust against database structural changes.

### 5. File Processing
* If a user uploads a profile picture on the UI, the frontend sends it via `FormData`. 
* The Express backend intercepts this using **Multer**, processes the file, saves it to the local `uploads/` directory (or cloud storage), and arguably saves the file path into the database using Prisma.
