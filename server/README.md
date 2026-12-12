# Blog-Backend-Go
A fast, lightweight, and scalable RESTful API backend for a blogging platform, built from scratch using Go (Golang). This project follows clean architecture principles, making it easy to extend, maintain, and integrate with any modern frontend framework (like React, Vue, or Next.js).

## Run locally

1. Create a MySQL database named `blogdata` or use the database in your
   `DATABASE_CONNECTION_STRING`. Run [database/schema.sql](database/schema.sql)
   in that database to create the posts table.
2. Set `DATABASE_CONNECTION_STRING` in your shell to your MySQL DSN. For the
   Expo web client, also set `BLOG_WEB_ORIGIN` to its exact origin, for example
   `http://localhost:8081`.
3. Run `go run .`. The API listens on port 5000.
