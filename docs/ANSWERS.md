# CampusBooks: checkpoint answers and test table

## Checkpoints
**Part 1.** `fetch` only rejects when the request cannot be made at all (network down, bad domain). A 404 is still a complete HTTP response, so the promise resolves and `catch` never runs; you must check `response.ok` and throw your own error.

**Part 2.** `next()` hands control to the next middleware or route in the chain. If a middleware neither calls `next()` nor sends a response, the request hangs forever. `/search` goes before `/:id` because Express matches in order, and `/:id` would capture the word "search" as an id.

**Part 3.** (a) Saved without a title: the **Model** (schema validation). (b) Page layout wrong: the **View** (HTML/CSS/UI code). (c) Wrong status code: the **Controller**.

**Part 4.** `GET /getAllBooks` becomes `GET /api/books`. `POST /deleteBook?id=3` becomes `DELETE /api/books/3` (the method is the action, the URL is a plural noun, the id belongs in the path).

**Part 5.** 401 = the server does not know who you are (no, bad or expired token). 403 = it knows who you are but you are not allowed. A JWT has three parts: header, payload, signature. The **signature** makes it trustworthy: it is created with the server's secret, so any tampering with the payload makes verification fail.

**Part 6.** The page and the API are served by the same Express app, so they share one origin (same protocol, host and port). CORS rules only restrict requests between different origins, so the browser never blocks these calls.

## Test table (run in Postman, then fill the Actual column)
| # | Request | Expected | Actual |
| --- | --- | --- | --- |
| 1 | GET /api/books | 200 and a list | |
| 2 | GET /api/books/not-a-real-id | 400 | |
| 3 | GET /api/books/ with a valid but unused id | 404 | |
| 4 | POST /api/books with no token | 401 | |
| 5 | POST /api/auth/register with a new user | 201, no password in the reply | |
| 6 | POST /api/auth/register with the same email | 409 | |
| 7 | POST /api/auth/login with a wrong password | 401, same message as a wrong email | |
| 8 | POST /api/books with a valid token and no title | 400 | |
| 9 | POST /api/books with a valid token and full data | 201 | |
| 10 | PATCH /api/books/:id with status sold | 200 and the new status | |
| 11 | DELETE /api/books/:id as a normal user | 403 | |
| 12 | GET /api/unknown | 404 as JSON, not HTML | |

## Common problems already avoided in this code
express.json() before routes · `await response.json()` · `/search` before `/:id` · dotenv on line 1 · `{ new: true, runValidators: true }` on updates · logger calls `next()`.
