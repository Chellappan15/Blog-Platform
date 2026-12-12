package main

import (
	posts "blog-backend/api"
	"blog-backend/database"
	"fmt"
	"net/http"
	"os"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/", handleRoot)
	mux.HandleFunc("/posts/getposts", posts.GetPosts)
	mux.HandleFunc("POST /posts/addpost", posts.AddPost)

	fmt.Println("Server started at :5000")
	db, error := database.Connect(os.Getenv("DATABASE_CONNECTION_STRING"))
	if error != nil {
		fmt.Println(error)
		return
	}
	// env := &ENV{DB: db}
	defer db.Close()
	fmt.Println("Connected to database")
	// mux.HandleFunc("/status", func(w http.ResponseWriter, r *http.Request) {
	// 	stats := env.DB.Stats()
	// 	w.Header().Set("Content-Type", "application/json")
	// 	json.NewEncoder(w).Encode(stats)
	// })

	http.ListenAndServe(":5000", withWebOrigin(mux, os.Getenv("BLOG_WEB_ORIGIN")))
}

func withWebOrigin(next http.Handler, allowedOrigin string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/posts/getposts", "/posts/addpost":
			w.Header().Add("Vary", "Origin")
			if allowedOrigin != "" && r.Header.Get("Origin") == allowedOrigin {
				w.Header().Set("Access-Control-Allow-Origin", allowedOrigin)
				if r.Method == http.MethodOptions {
					w.Header().Set("Access-Control-Allow-Methods", "GET, POST")
					w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
					w.WriteHeader(http.StatusNoContent)
					return
				}
			}
		}
		next.ServeHTTP(w, r)
	})
}

func handleRoot(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintf(w, "Hello world")
}
