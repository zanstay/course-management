# Course Management

A full-stack Course Management application built with:

- Node.js
- Express.js
- Alpine.js
- Neon PostgreSQL
- `@neondatabase/serverless`
- ES Modules

## Features

- View all courses in a responsive table
- Click a course title to load its details
- Edit course code, title, credit hours, and semester
- Save changes to Neon PostgreSQL
- Frontend loading, validation, success, and error states
- Server-side validation and error handling

## Project structure

```text
course-management/
├── index.js
├── package.json
├── .env.example
├── .gitignore
├── public/
│   ├── app.js
│   └── styles.css
├── routes/
│   └── courseRoutes.js
├── utils/
│   └── db.js
├── views/
│   └── index.html
└── sql/
    └── schema.sql
```

## 1. Create the Neon database table

Open the Neon SQL Editor and run the contents of:

```text
sql/schema.sql
```

## 2. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` and replace `DATABASE_URL` with your Neon connection string:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@HOST/DATABASE?sslmode=require
PORT=4000
```

Never commit `.env` to GitHub.

## 3. Install dependencies

```bash
npm install
```

## 4. Start the project

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Open:

```text
http://localhost:4000
```

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Check whether the API is running |
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:cid` | Get one course by ID |
| POST | `/api/courses` | Update a course |

## Important security note

Do not place your Neon password directly inside `utils/db.js`. Keep it in `.env` only. If a real connection string was previously shared publicly, rotate the Neon database password before using this project.
