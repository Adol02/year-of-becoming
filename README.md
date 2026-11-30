# Chapter 25

A personal scrapbook for Hareni's 25th year: vision board, goals, wishlist, journal, and a private desk for keeping it up to date.

The birthday date in the seed data is a placeholder, **15 December 2026**. Change it from the desk. The hidden birthday page lives at `/surprise` and is not linked in the menu.

## What you need

- Java 21
- Maven
- Node.js 22
- PostgreSQL 16

## Run it locally

Start PostgreSQL with Docker. It is published on port 5434 so it does not take the usual 5432:

```bash
docker compose up -d
```

If PostgreSQL is already installed on your machine and listening on 5432, create the database there and point the API at it:

```bash
sudo -u postgres psql -c "CREATE USER chapter25 WITH PASSWORD 'chapter25';"
sudo -u postgres psql -c "CREATE DATABASE chapter25 OWNER chapter25;"
export DB_URL=jdbc:postgresql://localhost:5432/chapter25
```

Start the API from `backend`:

```bash
cd backend
mvn spring-boot:run
```

Start the site from `frontend`:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5194](http://localhost:5194). The API listens on port 8094. If you start PostgreSQL with Docker Compose, it is published on port 5434.

The first time the API starts, if `ADMIN_PASSWORD` is not set, it writes a password to `backend/.secrets/admin-password`. Sign in at `/admin/login` with the username `hareni` and that password. The JWT signing secret is written to `backend/.secrets/jwt-secret` the same way. Neither file is committed.

## Environment

| Variable | Purpose | Local default |
| --- | --- | --- |
| `DB_URL` | JDBC URL | `jdbc:postgresql://localhost:5434/chapter25` |
| `DB_USERNAME` | Database user | `chapter25` |
| `DB_PASSWORD` | Database password | `chapter25` |
| `ADMIN_USERNAME` | Desk username | `hareni` |
| `ADMIN_PASSWORD` | Desk password | generated into `.secrets` |
| `JWT_SECRET` | At least 32 characters | generated into `.secrets` |
| `CORS_ORIGINS` | Allowed site origins | `http://localhost:5194` and `http://127.0.0.1:5194` |
| `UPLOAD_DIR` | Local photograph folder | `./uploads` |
| `STORAGE` | `local` or `s3` | `local` |
| `S3_BUCKET` | Bucket name when `STORAGE=s3` | empty |
| `S3_REGION` | Bucket region | `us-east-1` |
| `S3_PUBLIC_BASE_URL` | Public base for uploaded photographs | empty |
| `S3_PUBLIC_ACL` | Set `true` only if the bucket still allows public ACLs | `false` |
| `VITE_API_URL` | API origin for a built frontend | empty, same origin via the dev proxy |

AWS credentials are read from the standard environment (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`) when storage is S3. They are never written into the project.

## What is public, and what is not

Public: about, vision board, goals marked visible, wishlist, bucket list, the current page, business experiments without money amounts, published journal entries, lessons, photographs, approved guestbook notes, chapters, and the hidden `/surprise` page.

Private: the desk, the letter to a future self (unless you explicitly release it on its unlock date), journal entries that are not published, experiment investment and revenue amounts, and who reserved a wishlist item. A reservation only marks an item as promised.

Guestbook notes wait for approval. The form rejects very fast submissions and a hidden honeypot field.

## Photographs

The pictures shipping with the site are temporary Unsplash photographs, so the scrapbook has something in the frames. Replace them from the desk. Uploads are checked as JPEG, PNG, WEBP, or GIF and stored under `/uploads`, or in S3 when that is configured.

## Dates

Birthday countdowns, "today" on the bucket list, and the letter unlock use the Asia/Kolkata calendar date, so the chapter changes at midnight there rather than at UTC midnight.

## Production sketch

- Frontend: build `frontend` with `npm run build` and host the `dist` folder. Set `VITE_API_URL` to the API origin.
- API: run the Spring Boot jar with the environment variables above, PostgreSQL, and `CORS_ORIGINS` set to the site origin.
- Database migrations run automatically through Flyway on startup.
