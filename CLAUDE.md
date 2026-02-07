# Desktop Tutorial — Dev Notes

## Tech Stack
- Node.js + Express.js
- MySQL (via `mysql2/promise`)
- EJS templates (header/footer partials)
- `express-session` for auth
- `bcrypt` for password hashing

## Project Structure
```
app.js            — Entry point, Express setup, middleware
db.js             — MySQL connection pool (reads env vars)
routes/auth.js    — Register, login, logout
routes/items.js   — CRUD for items (auth required)
views/            — EJS templates (header.ejs, footer.ejs, page views)
schema.sql        — Database DDL (run once on MySQL server)
```

## Environment Variables
Set these on the server (Plesk > Node.js settings or `.env` file):
```
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=desktop_tutorial
SESSION_SECRET=a-long-random-string
PORT=3000
```

## Setup Commands (on server)
```bash
# Install dependencies
npm install

# Create the database (run schema.sql via MySQL CLI or phpMyAdmin)
mysql -u root -p < schema.sql

# Start the app
node app.js
```

## Deployment (Plesk Obsidian)
1. Upload project files to the server (via Git or Plesk file manager)
2. In Plesk, go to the domain > **Node.js** settings
3. Set **Application Root** to the project directory
4. Set **Application Startup File** to `app.js`
5. Configure environment variables (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, SESSION_SECRET)
6. Run `npm install` from the Node.js panel
7. Import `schema.sql` via phpMyAdmin or MySQL CLI
8. Click **Restart App**

## Routes
| Method | Path              | Auth Required |
|--------|-------------------|---------------|
| GET    | /                 | No            |
| GET/POST | /register       | No            |
| GET/POST | /login          | No            |
| POST   | /logout           | Yes           |
| GET    | /items            | Yes           |
| GET    | /items/new        | Yes           |
| POST   | /items            | Yes           |
| GET    | /items/:id/edit   | Yes           |
| POST   | /items/:id        | Yes           |
| POST   | /items/:id/delete | Yes           |
