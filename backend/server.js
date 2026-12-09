
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Backend test
app.get("/", (req, res) => {
    res.send("Library Management Backend Running!");
});

// MySQL connection test
app.get("/api/db-test", (req, res) => {
    db.query("SELECT DATABASE() AS databaseName", (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Connection Failed"
            });
        }

        res.json({
            message: "MySQL Connected Successfully!",
            database: result[0].databaseName
        });
    });
});

// Get all books
app.get("/api/books", (req, res) => {
    db.query("SELECT * FROM books ORDER BY book_id DESC", (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});


// Add new book
app.post("/api/books", (req, res) => {
    const { book_title, author, category, availability_status } = req.body;

    const sql = `
        INSERT INTO books
        (book_title, author, category, availability_status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [book_title, author, category, availability_status],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Book added successfully!",
                book_id: result.insertId
            });
        }
    );
});


const PORT = 5001;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
