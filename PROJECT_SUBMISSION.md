# The Checklist Co. — Project Submission & Documentation

**Submitted by:** Tayseer Farooq
**Email:** tayseer.farooq69@gmail.com
**Submission Date:** 10 June 2026
**Project:** The Checklist Co. — Full-Stack B2B Compliance & Legal Services Platform

---

## Certificate of Completion

> This document certifies that the following web application — **The Checklist Co.** — was fully designed, developed, and submitted by **Tayseer Farooq**. All features, architecture decisions, code, and configurations documented herein were produced as part of this project submission.
>
> **Git Repository:** `THE CHECKLIST CO.` (branch: `main`)
> **Latest Commit:** `9f256b9` — chore: push pending changes

---

## Project Overview

The Checklist Co. is a full-stack B2B SaaS web application designed to help businesses manage compliance, HR, contracts, and legal licensing processes. It includes a public-facing marketing website, a secure client portal, and a fully featured admin panel — all backed by a REST API and a PostgreSQL database.

---

## Tech Stack

### Frontend

| Category | Technology |
|---|---|
| Framework | React 18 with TypeScript |
| Build Tool | Vite v5 with SWC plugin |
| Routing | React Router DOM v6 |
| UI Components | Shadcn UI + Radix UI Primitives |
| Styling | Tailwind CSS v3 (with typography plugin) |
| Icons | Lucide React |
| Data Fetching | TanStack React Query v5 |
| Forms & Validation | React Hook Form + Zod |
| Charts | Recharts |
| Notifications | Sonner (toasts) |
| Theming | next-themes (dark/light mode) |
| Carousel | Embla Carousel |
| Security | DOMPurify (HTML sanitization) |
| Date Utilities | date-fns |
| OTP Input | input-otp |
| Class Utilities | class-variance-authority, clsx, tailwind-merge |

### Backend

| Category | Technology |
|---|---|
| Runtime | Node.js with TypeScript |
| Framework | Express.js v4 |
| Database | PostgreSQL 16 |
| ORM | Prisma v5 |
| Auth | JWT (access + refresh tokens via HttpOnly cookies) |
| Password Hashing | bcryptjs |
| Security Headers | Helmet |
| Rate Limiting | express-rate-limit |
| File Uploads | Multer (25MB limit) |
| Email | Nodemailer + Resend (SMTP via Office365) |
| Validation | Zod |
| Error Handling | express-async-errors, custom AppError classes |
| IDs | uuid |

### Infrastructure & DevOps

| Category | Technology |
|---|---|
| Containerisation | Docker + Docker Compose |
| Reverse Proxy | Nginx |
| Database Backups | pg_dump (automated daily, 30-day retention) |
| Data Persistence | Docker named volumes |
| Health Checks | Express health endpoint (`/api/health`) |

---

## Features

### Public Website

| Feature | Description |
|---|---|
| Home Page | Hero section, service highlights, testimonials, call-to-action |
| About Page | Company mission and team information |
| Services Page | Detailed service categories — Regulatory, HR Compliance, Contract Management, Licenses & Permits |
| Blog | Publicly accessible blog listing with individual post pages |
| Contact Form | Public contact form that sends an email notification to the support team |
| 404 Page | Custom not-found error page |
| Dark / Light Mode | Theme toggle using next-themes |
| Fully Responsive | Mobile-first design with Tailwind CSS |
| Google Maps Embed | Exact location embedded with an "Open in Google Maps" link |

---

### Client Portal

| Feature | Description |
|---|---|
| Secure Login | Email and password login with HttpOnly cookie-based JWT tokens |
| Client Dashboard | Overview of assigned services, timeline progress, document count, invoices |
| Service Timeline | Step-by-step task timeline per service with completion tracking |
| Documents | Upload and browse documents scoped to the logged-in client |
| Billing | View invoices and their payment statuses (Unpaid, Paid, Overdue, Cancelled) |
| Automatic Token Refresh | Silent token renewal on 401 responses — seamless session management |

---

### Admin Panel

| Feature | Description |
|---|---|
| Admin Dashboard | High-level stats (clients, services, documents, invoices, audit log count), recent activity feed, client progress cards |
| Client Management | Create, view, edit, and deactivate client accounts; view associated service/document/invoice counts |
| User Management | Create and manage user accounts; assign roles (Admin, Client); link users to clients; activate/deactivate accounts |
| Service Management | Create services for clients; set status (Open, In Progress, Completed, On Hold); manage timeline tasks with due dates, sort order, and completion flags; automatic progress percentage calculation |
| Document Management | Upload files (PDF, images, Office documents) up to 25 MB; categorise as Legal, Compliance, Invoice, or Other; link to clients and services; view file metadata |
| Invoice Management | Create invoices with unique invoice numbers; set amounts and due dates; track status (Unpaid, Paid, Overdue, Cancelled); link to clients |
| Audit Logs | Full activity log with timestamps, IP address, user agent, action type, entity type; filterable; paginated (up to 100 per page) |
| Blog CMS | Create, edit, and publish blog posts with cover images, rich content, slug-based URLs, author attribution, and draft/publish states |

---

## Database Schema

The following models are defined in Prisma and backed by PostgreSQL:

| Model | Purpose |
|---|---|
| `User` | Login accounts with role (ADMIN or CLIENT) and optional client link |
| `Client` | Business accounts with reference ID, contact info, and active status |
| `Service` | Compliance/legal service assigned to a client with status tracking |
| `TimelineTask` | Individual steps/milestones within a service |
| `Document` | Uploaded files with metadata, category, and uploader reference |
| `Invoice` | Billing records with status and due date |
| `AuditLog` | Immutable log of all user actions with metadata |
| `Session` | Refresh token management with IP and user agent tracking |
| `BlogPost` | CMS content with slug, cover image, and publish state |

---

## API Endpoints

| Module | Endpoints |
|---|---|
| Auth | `POST /api/auth/login`, `/register`, `/refresh`, `/logout` |
| Clients | `GET`, `POST /api/clients`; `GET`, `PUT`, `DELETE /api/clients/:id` |
| Services | Full CRUD on `/api/services`; timeline task sub-routes |
| Documents | Upload, list, delete on `/api/documents` |
| Invoices | Full CRUD on `/api/invoices` |
| Blog | Full CRUD on `/api/blog`; public listing and slug lookup |
| Audit Logs | `GET /api/audit-logs` (admin only, paginated, filterable) |
| Contact | `POST /api/contact` (public, sends email) |
| Health | `GET /api/health` |

---

## Security Implementation

- **HttpOnly cookies** for JWT storage — prevents XSS token theft
- **SameSite: Strict** cookie flag — CSRF protection
- **Helmet** — sets secure HTTP headers (CSP, HSTS, etc.)
- **Rate limiting** — 10 auth attempts/min, 100 general requests/min
- **bcryptjs** — secure password hashing
- **Zod validation** — all API inputs validated at boundaries
- **RBAC middleware** — role checks enforced server-side on every protected route
- **Audit logging** — all sensitive actions logged with IP and user agent; passwords redacted from logs
- **DOMPurify** — sanitises HTML on the frontend before rendering

---

## Project Structure

```
THE CHECKLIST CO./
├── checklistfrontend/          # React + TypeScript + Vite frontend
│   └── src/
│       ├── pages/              # All page components (Home, Admin*, Client*, Blog, etc.)
│       ├── components/         # Layouts, navigation, shared UI
│       ├── lib/                # API client, utility functions
│       ├── hooks/              # Custom React hooks
│       └── components/ui/      # 50+ Shadcn/Radix UI components
│
├── server/                     # Express + TypeScript backend
│   ├── src/
│   │   ├── modules/            # Feature modules (auth, clients, services, documents, billing, blog, audit, contact)
│   │   ├── middleware/         # Auth, RBAC, audit logger, error handler
│   │   ├── config/             # Env validation (Zod), Prisma client singleton
│   │   └── utils/              # JWT helpers, email transport, error classes
│   └── prisma/
│       └── schema.prisma       # Full database schema
│
├── docker-compose.yml          # PostgreSQL, API, frontend, backup, migration services
└── .env.example                # Environment variable template
```

---

## Summary

This project delivers a production-ready, full-stack web application with:

- **9 database models** across a normalised PostgreSQL schema
- **30+ API endpoints** covering authentication, content, billing, compliance, and CMS
- **Admin panel** with full CRUD across clients, services, documents, invoices, users, and blog
- **Client portal** with scoped access to own data, timelines, documents, and billing
- **Public website** with marketing pages, blog, and contact functionality
- **Enterprise-grade security** including HttpOnly cookies, RBAC, rate limiting, audit logging, and Helmet
- **Containerised deployment** via Docker Compose with automated database backups and Nginx reverse proxy

---

*This document was prepared on 10 June 2026 to certify and summarise the work completed by Tayseer Farooq on The Checklist Co. project.*
