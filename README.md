# Guardian Escolar

Guardian Escolar is a modern, full-stack application designed to manage school attendance, solvency, and communication between teachers, guardians, and students. It features a Node.js backend API and a React-based web interface.

## Features

- **User Management:** Role-based access control for SuperAdmins, Admins, Staff, Teachers, Guardians, and Students.
- **Attendance Tracking:** Manual and facial-recognition-ready check-in/out system.
- **Solvency Management:** Track and update student payment solvency status.
- **Reporting:** Generate and export attendance reports in various formats (CSV, XLSX, PDF).
- **Notifications:** Real-time email and push notifications for guardians on student check-in/out.

## Tech Stack

**Backend:**
- Node.js 20.x, Express, TypeScript
- Sequelize ORM with PostgreSQL
- JWT for authentication (Access + Refresh Tokens)
- Winston for logging
- BullMQ for background jobs (Redis)
- Zod for validation

**Frontend:**
- Vite, React 18, TypeScript
- React Router, Zustand, React Query
- Tailwind CSS with shadcn/ui
- Day.js for date handling
- Font Awesome for icons

## Prerequisites

Before you begin, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v20.x LTS)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/get-started) and Docker Compose

## Getting Started

Follow these steps to get your development environment up and running.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd guardian-escolar
```

### 2. Set Up Environment Variables

Copy the example environment files for both the server and web applications.

```bash
cp server/.env.example server/.env
cp web/.env.example web/.env
```

Review the `.env` files and update the values as needed (e.g., database credentials, JWT secrets).

### 3. Start Dependent Services

This project uses Docker to run PostgreSQL, pgAdmin, and Redis. Start them with Docker Compose:

```bash
docker-compose up -d
```
- **PostgreSQL** will be available on port `5432`.
- **pgAdmin** will be available at `http://localhost:5050`.
- **Redis** will be available on port `6379`.

### 4. Install Dependencies

Install all project dependencies using `pnpm`.

```bash
pnpm install
```

### 5. Run Database Migrations and Seeders

Set up the database schema and populate it with initial data (roles, SuperAdmin user, etc.).

```bash
pnpm --filter server exec sequelize-cli db:migrate
pnpm --filter server exec sequelize-cli db:seed:all
```

## Running the Application

You can run the server and web applications separately or concurrently.

- **Run Server Only:**
  ```bash
  pnpm dev:server
  ```
  The server will be available at `http://localhost:3000`.

- **Run Web App Only:**
  ```bash
  pnpm dev:web
  ```
  The web app will be available at `http://localhost:5173`.

- **Run Both Concurrently:**
  ```bash
  pnpm dev
  ```

## Available Scripts

- `pnpm dev`: Runs both the server and web app in development mode.
- `pnpm install:all`: Installs dependencies for both workspaces.
- `pnpm --filter <app-name> <script>`: Runs a specific script in one of the workspaces (e.g., `pnpm --filter server lint`).

## First Admin User

The database seeder creates a default SuperAdmin user with the following credentials:
- **Email:** `superadmin@guardianescolar.com`
- **Password:** `password`

You can use these credentials to log in for the first time.
