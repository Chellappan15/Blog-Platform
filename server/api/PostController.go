package posts

import (
	"blog-backend/database"
	"encoding/json"
	"log"
	"net/http"
	"strings"

	_ "github.com/go-sql-driver/mysql"
)

type Post struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
}

type DBPost struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Date        string `json:"date"`
}

var mockDB = []Post{
	{ID: 1, Title: "Introduction to Go", Description: "Go is fast and simple."},
	{ID: 2, Title: "Understanding Struct Tags", Description: "Struct tags bridge Go and JSON."},
}

func GetPosts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	blogData := []DBPost{}

	rows, err := database.DB.Db.Query(database.GetQuery())
	if err != nil {
		log.Println("Database query error:", err)
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var id int
	var title string
	var description string
	var date string

	for rows.Next() {
		err := rows.Scan(&id, &title, &description, &date)
		if err != nil {
			log.Println("Row scan error:", err)
			http.Error(w, "Error processing data", http.StatusInternalServerError)
			return
		}
		blogData = append(blogData, DBPost{ID: id, Title: title, Description: description, Date: date})
	}

	if err = rows.Err(); err != nil {
		log.Println("Row iteration error:", err)
		http.Error(w, "Error iterating data", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(blogData)
}

func AddPost(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var newPost Post
	err := json.NewDecoder(r.Body).Decode(&newPost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	newPost.Title = strings.TrimSpace(newPost.Title)
	newPost.Description = strings.TrimSpace(newPost.Description)
	if newPost.Title == "" || newPost.Description == "" {
		http.Error(w, "Fill out all the details", http.StatusBadRequest)
		return
	}

	_, dbError := database.DB.Db.ExecContext(r.Context(), database.PostAddQuery(), newPost.Title, newPost.Description)

	if dbError != nil {
		log.Println("Insert post:", dbError)
		http.Error(w, "Could not save post", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode("Post added successfully")
}

func editPost(w http.ResponseWriter, r *http.Request) {
	var updatePost Post
	if err := json.NewDecoder(r.Body).Decode(&updatePost); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
}
