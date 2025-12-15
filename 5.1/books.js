const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const books = [
    {isbn: "978-0439139601", title: "Harry Potter and the Goblet of Fire", year: "2000", author: "J.K. Rowling"},
    {isbn: "978-0261103573", title: "The Lord of the Rings", year: "1954", author: "J.R.R. Tolkien"},
    {isbn: "978-0451524935", title: "1984", year: "1949", author: "George Orwell"},
    {isbn: "978-0141439600", title: "Pride and Prejudice", year: "1813", author: "Jane Austen"}
];

app.get('/books', (req, res) => {
    res.send(books)
});

app.get('/books/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books.find(books => books.isbn === isbn);

    res.send(book.title);
});

app.post('/books', (req, res) => {
    const newBooks = [...books, {isbn: "test", title: "test", year: "test", author: "test"}];

    res.send(newBooks);
});

app.put('/books/:isbn', (req, res) => {
    const { isbn } = req.params;
    const { title, year, author } = req.body;

    const index = books.findIndex(b => b.isbn === isbn);

    books[index] = { isbn, title, year, author };
    res.json(books[index]);
});

app.put('/books/:isbn', (req, res) => {
  const { isbn } = req.params;
  const { title, year, author } = req.body;

  if (!title || !year || !author) {
    return res.status(400).json({ error: "title, year, and author are required" });
  }

  const index = books.findIndex(b => b.isbn === isbn);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  books[index] = { isbn, title, year, author };
  res.json(books[index]);
});

app.delete('/books/:isbn', (req, res) => {
  const { isbn } = req.params;
  const index = books.findIndex(b => b.isbn === isbn);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.json(deletedBook);
});

app.patch('/books/:isbn', (req, res) => {
  const { isbn } = req.params;
  const updates = req.body;

  const index = books.findIndex(b => b.isbn === isbn);
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const book = books[index];

  books[index] = { ...book, ...updates };

  res.json(books[index]);
});

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});