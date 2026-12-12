# Blog Platform

Blog Platform is a React Native and Expo app backed by a Go REST API and MySQL. Readers can browse the latest posts, search by title or description, and open full articles. Writers can publish from the app, and the feed refreshes after a successful submission.

## Architecture

```mermaid
flowchart LR
    Client["React Native and Expo client"]
    API["Go REST API · port 5000"]
    DB[("MySQL · POSTS table")]

    Client -->|JSON over HTTP| API
    API -->|SQL queries and inserts| DB
```

| Folder | Responsibility |
| --- | --- |
| [`client/Blog-App`](client/Blog-App) | Expo Router screens, feed search, post details, and the publish form |
| [`server`](server) | Go HTTP handlers, MySQL connection, and post queries |
| [`server/database/schema.sql`](server/database/schema.sql) | Posts table and feed-order index |

The API serves posts newest first. The client searches the loaded feed and uses the selected post ID to display the full article. The current API supports listing and creating posts.

## Run locally

Use Node.js 24.3 or later on the 24.x release line, npm, Go 1.26.1 or later, and MySQL 8. Start MySQL before running the API.

### 1. Create the database

From the repository root, open the MySQL shell with an account that can create a database.

```powershell
mysql -u root -p
```

Run these commands in the MySQL shell.

```sql
CREATE DATABASE IF NOT EXISTS blogdata CHARACTER SET utf8mb4;
USE blogdata;
SOURCE server/database/schema.sql;
```

### 2. Start the Go API

In PowerShell, start in the repository root. Replace the example username and password with the credentials for your local MySQL account.

```powershell
Set-Location server
$env:DATABASE_CONNECTION_STRING = 'your_user:your_password@tcp(127.0.0.1:3306)/blogdata'
$env:BLOG_WEB_ORIGIN = 'http://localhost:8081'
go run .
```

The API listens on port `5000`. `BLOG_WEB_ORIGIN` must match the web client's exact scheme, host, and port. Android and iOS clients can connect without this browser setting.

### 3. Start the Expo client

In a second PowerShell window, start in the repository root.

```powershell
Set-Location client/Blog-App
npm install
npm run web -- --port 8081
```

Open `http://localhost:8081` in your browser. For an Android emulator, run `npm run android` from the same folder. The client defaults to `http://localhost:5000` on web and `http://10.0.2.2:5000` on the Android emulator. On a physical device, set `EXPO_PUBLIC_BLOG_API_URL` in `client/Blog-App/.env.local` to your computer's reachable LAN address and port, then restart Expo.

## API endpoints

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/posts/getposts` | JSON array of posts with `id`, `title`, `description`, and `date`, ordered newest first |
| `POST` | `/posts/addpost` | Publishes a post from JSON containing `title` and `description`. Returns HTTP `200` on success |

Confirm that the API is reachable by requesting the feed. A freshly created database returns an empty array.

```powershell
curl.exe http://localhost:5000/posts/getposts
```

## Publishing a post

```mermaid
sequenceDiagram
    actor Writer
    participant App as Expo client
    participant API as Go API
    participant DB as MySQL

    Writer->>App: Enter a title and description
    App->>API: POST /posts/addpost
    API->>API: Decode JSON and validate fields
    alt Invalid input
        API-->>App: 400 Bad Request
        App-->>Writer: Show an error and keep the draft
    else Valid input
        API->>DB: Insert the post
        alt Insert succeeded
            DB-->>API: Confirm the insert
            API-->>App: 200 OK
            App->>API: GET /posts/getposts
            API->>DB: Query newest posts first
            DB-->>API: Return post rows
            API-->>App: Return the JSON feed
            App-->>Writer: Show the new post in the feed
        else Insert failed
            DB-->>API: Return a database error
            API-->>App: 500 Internal Server Error
            App-->>Writer: Show an error and keep the draft
        end
    end
```

To try the full flow, publish an article from **Add Post**, confirm it appears at the top of the feed, search for a word in its description, and open the article.
