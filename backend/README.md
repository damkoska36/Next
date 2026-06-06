# NextStep — Backend

Node.js + Express + PostgreSQL + Prisma backend for the NextStep job-board platform.

---

## Stack

| Layer       | Technology          |
|-------------|---------------------|
| Runtime     | Node.js             |
| Framework   | Express.js          |
| Database    | PostgreSQL           |
| ORM         | Prisma              |
| Auth        | JWT + bcrypt        |
| Dev server  | nodemon             |

---

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Create your .env file

```bash
cp .env.example .env
```

Then edit `.env` and fill in your PostgreSQL credentials and a JWT secret:

```
DATABASE_URL="postgresql://your_user:your_password@localhost:5432/nextstep"
JWT_SECRET="pick_a_long_random_string"
PORT=5000
```

### 3. Create the PostgreSQL database

In your terminal (with PostgreSQL running):

```bash
psql -U postgres
CREATE DATABASE nextstep;
\q
```

### 4. Run Prisma migration (creates tables)

```bash
npm run prisma:migrate
```

### 5. Generate Prisma client

```bash
npm run prisma:generate
```

### 6. Seed the database

```bash
npm run prisma:seed
```

This creates:
- 1 admin account
- 3 student accounts
- 3 company accounts
- 8 job listings
- 7 applications

**Seed credentials:**

| Role      | Email                          | Password    |
|-----------|-------------------------------|-------------|
| Admin     | admin@nextstep.com            | admin123    |
| Student 1 | ana.petrova@student.com       | student123  |
| Student 2 | marko.iliev@student.com       | student123  |
| Student 3 | elena.stojanova@student.com   | student123  |
| Company 1 | hr@technova.com               | company123  |
| Company 2 | hr@datastream.io              | company123  |
| Company 3 | hr@designhub.co               | company123  |

### 7. Start the dev server

```bash
npm run dev
```

Server runs at: `http://localhost:5000`

---

## API Endpoints

### Health

| Method | URL           | Description        |
|--------|---------------|--------------------|
| GET    | /api/health   | Check server status |

### Auth

| Method | URL                          | Auth required | Description              |
|--------|------------------------------|---------------|--------------------------|
| POST   | /api/auth/register/student   | No            | Register as student       |
| POST   | /api/auth/register/company   | No            | Register as company       |
| POST   | /api/auth/login              | No            | Login, receive JWT token  |
| GET    | /api/auth/me                 | Yes (Bearer)  | Get current user info     |

---

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # Database models and enums
│   └── seed.js            # Sample data
├── src/
│   ├── config/
│   │   └── prisma.js      # Prisma client singleton
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification
│   │   └── roleMiddleware.js   # Role-based access control
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── healthRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```
