
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5001/api/books";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    status: "Available"
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Convert database data into frontend format
  const formatBooks = (data) => {
    return data.map((book) => ({
      bookId: String(book.book_id),
      title: book.book_title,
      author: book.author,
      category: book.category,
      status: book.availability_status
    }));
  };

  // Get books from database
  const fetchBooks = async () => {
    try {
      setError("");

      const response = await axios.get(API_URL);
      setBooks(formatBooks(response.data));
    } catch (error) {
      console.error("API Error:", error);
      setError("Unable to load books from database");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Add book
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId !== null) {
      alert("Update functionality next step lo connect cheddam.");
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        book_title: form.title,
        author: form.author,
        category: form.category,
        availability_status: form.status
      });

      alert(response.data.message || "Book added successfully!");

      await fetchBooks();

      setForm({
        title: "",
        author: "",
        category: "",
        status: "Available"
      });

      setEditId(null);

    } catch (error) {
      console.error("Add Book Error:", error);
      alert(error.response?.data?.error || "Unable to add book");
    }
  };

  // Edit book
  const handleEdit = (book) => {
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      status: book.status
    });

    setEditId(book.bookId);
  };

  // Delete book (API connection pending)
  const handleDelete = (id) => {
    alert("Delete API next step lo connect cheddam.");
  };

  // Search books
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  // Dashboard calculations
  const available = books.filter(
    (book) => book.status === "Available"
  ).length;

  const issued = books.filter(
    (book) => book.status === "Issued"
  ).length;

  return (
    <div className="app">

      <header>
        <h1>📚 Library Management</h1>
        <p>Manage your library book records</p>
      </header>

      {/* Dashboard */}
      <section className="stats">

        <div className="stat-card">
          <h3>Total Books</h3>
          <h2>{books.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Available Books</h3>
          <h2>{available}</h2>
        </div>

        <div className="stat-card">
          <h3>Issued Books</h3>
          <h2>{issued}</h2>
        </div>

      </section>

      {/* Add Book Form */}
      <section className="form-section">

        <h2>{editId !== null ? "Update Book" : "Add New Book"}</h2>

        <form onSubmit={handleSubmit}>

          {/* Auto Generated Book ID */}
          <input
            placeholder="Book ID (Auto Generated)"
            value="Auto Generated"
            disabled
          />

          <input
            placeholder="Book Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            required
          />

          <input
            placeholder="Author"
            value={form.author}
            onChange={(e) =>
              setForm({ ...form, author: e.target.value })
            }
            required
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            required
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>

          <button type="submit">
            {editId !== null ? "Update Book" : "Add Book"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({
                  title: "",
                  author: "",
                  category: "",
                  status: "Available"
                });
              }}
            >
              Cancel
            </button>
          )}

        </form>
      </section>

      {/* Books Table */}
      <section className="table-section">

        <h2>Library Books</h2>

        {loading && <p>Loading books...</p>}

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        <input
          className="search"
          placeholder="Search by book title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredBooks.map((book) => (
                <tr key={book.bookId}>
                  <td>{book.bookId}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.status}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(book)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(book.bookId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && filteredBooks.length === 0 && (
                <tr>
                  <td colSpan="6">No books found</td>
                </tr>
              )}

            </tbody>
          </table>

        </div>
      </section>

    </div>
  );
}

export default App;
