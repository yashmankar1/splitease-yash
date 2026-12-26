# SplitEasy

Track shared expenses for one group. Express and Mongoose store people and expenses in MongoDB Atlas. The React client uses the same group across browsers. Run locally with trusted users because the API has no authentication.

## Run locally

Use Node.js 22.13 or later in the Node 22 line, npm, and an active MongoDB Atlas cluster. Allow your IP in Atlas and grant your database user read/write access to the chosen database. The API uses transactions, so local MongoDB installations need a replica set.

In the first terminal, run the following commands from the repository root.

```powershell
cd server
npm ci
Copy-Item .env.example .env
```

Skip the copy if you already have a local .env file. In server/.env set MONGO_URI to the Atlas Drivers URI including /splitease before any query string. URL-encode special characters in credentials. Keep PORT=5051 and never commit .env.

```powershell
npm run dev
```

Wait for the MongoDB connection message. Check http://localhost:5051/api/health. If startup fails, check the hostname, credentials, cluster status and IP access list.

## Verify the API

With the server running, open Postman and send requests to the routes below using http://127.0.0.1:5051 as the base URL. Run npm test in server for offline tests.

| Method | Path | Result |
| --- | --- | --- |
| GET | /api/people | 200 list people |
| POST | /api/people | 201 create a person with a unique name |
| DELETE | /api/people/:id | 200 remove person and their expenses together |
| GET | /api/expenses | 200 list newest first |
| POST | /api/expenses | 201 add an expense |
| PUT | /api/expenses/:id | 200 update one or more fields |
| DELETE | /api/expenses/:id | 200 remove an expense |

Use JSON bodies. Create a person with `{"name":"Aman"}` before sending `{"description":"Dinner","amount":900,"paidBy":"Aman"}`. Amounts are rupees. Use the exact saved name and an optional ISO date string. The server defaults to the current date. Use the returned _id for edits and deletes. Errors include an error message. Invalid input returns 400 and missing records return 404.

## Start the client

In a second terminal from the repository root, run the following.

```powershell
cd client
npm ci
npm run dev
```

Open the URL printed by Vite. Its development proxy forwards /api to port 5051. For a production build, serve /api on the same origin. Run npm run lint, node --test src/utils/summary.test.js and npm run build in client.

Add a person and expense, reload, and confirm the amount and payer remain. Check the same group in a fresh browser profile. Week 1 browser data is not imported automatically.

## Project layout

- `client/src/api` handles HTTP requests. The trip hook manages loading, errors and updates. Only the trip title is saved locally.
- `server/src/models` defines Person and Expense. Routes handle input validation and database operations. Tests live in `server/test`.
