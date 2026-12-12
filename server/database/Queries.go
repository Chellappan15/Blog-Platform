package database

func PostAddQuery() (query string) {
	query = `INSERT INTO POSTS (title, description) VALUES (?, ?);`
	return
}

func GetQuery() (query string) {
	query = `SELECT id, title, description, date FROM POSTS ORDER BY date DESC, id DESC;`
	return
}
