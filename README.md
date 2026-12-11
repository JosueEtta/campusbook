# CampusBooks

Second-hand textbook platform: Express + MongoDB (Mongoose) + JWT, with a fetch-based front end.

## Run it
1. `npm install`
2. Copy `.env.example` to `.env`, set `MONGO_URI` (local MongoDB or Atlas) and a real `JWT_SECRET`:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
3. `npm run dev` then open http://localhost:3000

## Make an admin (needed for test 11 / DELETE)
Everyone registers as `user`. In Compass, edit your user document in the `users` collection and set `role` to `admin`, then log in again.

## API
| Method | URL | Auth | Success |
| --- | --- | --- | --- |
| GET | /api/books (?status, minPrice, maxPrice, page, limit) | public | 200 |
| GET | /api/books/search?title= | public | 200 |
| GET | /api/books/:id | public | 200 |
| POST | /api/books | token | 201 |
| PUT | /api/books/:id | token (owner/admin) | 200 |
| PATCH | /api/books/:id (status only) | token (owner/admin) | 200 |
| DELETE | /api/books/:id | token + admin | 200 |
| POST | /api/auth/register | public | 201 |
| POST | /api/auth/login | public | 200 |

All responses: `{ success, message, data }`.

## Layout
`server.js` · `routes/` · `controllers/` · `models/` · `middleware/` · `public/` (home.html + js modules) · `part1/books.js` · `postman/` · `docs/`
# campusbook
