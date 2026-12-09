# Japanese Learning Platform API

Base URL: `http://localhost:3001/api`

## Conventions

- Success envelope:
  ```json
  {
    "data": {},
    "meta": {
      "page": 1,
      "limit": 20,
      "total": 100
    }
  }
  ```
- Error envelope:
  ```json
  {
    "statusCode": 400,
    "message": "Validation failed",
    "code": "VALIDATION_ERROR"
  }
  ```
- Protected write endpoints require `Authorization: Bearer <jwt>` and role guard where noted (`ADMIN`).

## Endpoints

### Auth
- `POST /api/auth/register` — Register with `email`, `password`, `name`, `jlptLevel`
- `POST /api/auth/login` — Login with `email`, `password` -> `{ accessToken, user }`
- `POST /api/auth/oauth` — Exchange Google OAuth profile for backend JWT (used by NextAuth)
- `GET /api/auth/me` — Current authenticated user profile

### Content & Courses
- `GET /api/courses?level=N5` — List courses and their lessons
- `GET /api/lessons/:slug` — Lesson detail with vocabulary, kanji, grammar, comments
- `GET /api/vocabulary?level=N5&lessonId=&q=&page=1&limit=20` — Paginated vocabulary
- `GET /api/kanji?level=N5&q=&page=1&limit=20` — Paginated kanji with linked vocabulary
- `GET /api/grammar?level=N5&lessonId=&q=&page=1&limit=20` — Paginated grammar points
- `GET /api/search?q=たべる&type=all|vocab|kanji|grammar|lesson` — Full-text & `pg_trgm` Japanese/Vietnamese search

### Practice (SRS & Quiz)
- `GET /api/srs/due?limit=20` — Due flashcards (`dueDate <= now`) plus new cards option
- `POST /api/srs/review` — Submit SM-2 rating (`vocabId`, `quality`: `0 | 3 | 4 | 5`)
- `GET /api/tests?level=N5&type=` — List available quizzes / JLPT mock tests
- `GET /api/tests/:id` — Get quiz questions (without exposing `correctAnswer`)
- `POST /api/tests/:id/attempt` — Submit answers (`{ answers: [{ questionId, answer }], startedAt }`), server grades and saves `TestAttempt`

### Progress & Comments
- `GET /api/progress/summary` — Learned vocab count, completed lessons, 7-day accuracy, streak days
- `POST /api/progress/complete` — Mark a lesson as `IN_PROGRESS` or `COMPLETED`
- `POST /api/lessons/:slug/comments` — Create lesson comment or reply (`parentId`)

### Admin (Requires `ADMIN` role)
- `POST /api/admin/lessons` / `PATCH /api/admin/lessons/:id` / `DELETE /api/admin/lessons/:id`
- `POST /api/admin/vocabulary` / `PATCH /api/admin/vocabulary/:id` / `DELETE /api/admin/vocabulary/:id`
- `POST /api/admin/kanji` / `PATCH /api/admin/kanji/:id` / `DELETE /api/admin/kanji/:id`
- `POST /api/admin/grammar` / `PATCH /api/admin/grammar/:id` / `DELETE /api/admin/grammar/:id`
- `GET /api/admin/users` / `PATCH /api/admin/users/:id/role`
- `POST /api/admin/upload` — Upload lesson audio or kanji image

