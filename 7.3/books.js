const express = require('express')
const session = require('express-session')
const app = express()
const port = 3000

app.use(express.json())

app.use(
  session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
  })
)

function requireAuth (req, res, next) {
  if (req.session.authenticated) {
    next()
  } else {
    res.status(401).send('Unauthorized: Please log in.')
  }
}

const books = [
  { isbn: '978-0439139601', title: 'Harry Potter and the Goblet of Fire', year: '2000', author: 'J.K. Rowling' },
  { isbn: '978-0261103573', title: 'The Lord of the Rings', year: '1954', author: 'J.R.R. Tolkien' },
  { isbn: '978-0451524935', title: '1984', year: '1949', author: 'George Orwell' },
  { isbn: '978-0141439600', title: 'Pride and Prejudice', year: '1813', author: 'Jane Austen' }
]

app.post('/login', (req, res) => {
  const { email, password } = req.body

  // Checks if user gave an email and password.
  if (!email || !password) {
    return res.status(400).send('E-Mail and Password are required.')
  }

  // Valid credentials
  const validEmail = 'oliver@oliver.ch'
  const validPassword = '67'

  // Validates session
  if (email === validEmail && password === validPassword) {
    req.session.authenticated = true
    req.session.email = email
    return res.status(201).send('Logged in successfully.')
  } else {
    return res.status(401).send('Invalid Email or Password.') // Rejection
  }
})

app.get('/verify', (req, res) => {
  if (req.session.authenticated === true) {
    return res.status(200).json({ email: req.session.email })
  } else {
    return res.status(401).send('Unauthorized: Invalid Session.')
  }
})

app.delete('/logout', (req, res) => {
  if (req.session.authenticated === true) {
    req.session.destroy(err => {
      if (err) return res.status(500).send('Error logging out.')
      res.sendStatus(204)
    })
  } else {
    res.sendStatus(204)
  }
})

app.get('/books', requireAuth, (req, res) => {
  res.send(books)
})

app.get('/books/:isbn', (req, res) => {
  const isbn = req.params.isbn
  const book = books.find(books => books.isbn === isbn)

  res.send(book.title)
})

app.post('/books', (req, res) => {
  const newBooks = [...books, { isbn: 'test', title: 'test', year: 'test', author: 'test' }]

  res.send(newBooks)
})

app.put('/books/:isbn', (req, res) => {
  const { isbn } = req.params
  const { title, year, author } = req.body

  if (!title || !year || !author) {
    return res.status(400).json({ error: 'title, year, and author are required' })
  }

  const index = books.findIndex(b => b.isbn === isbn)
  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' })
  }

  books[index] = { isbn, title, year, author }
  res.json(books[index])
})

app.delete('/books/:isbn', (req, res) => {
  const { isbn } = req.params
  const index = books.findIndex(b => b.isbn === isbn)

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' })
  }

  const deletedBook = books.splice(index, 1)[0]
  res.json(deletedBook)
})

app.patch('/books/:isbn', (req, res) => {
  const { isbn } = req.params
  const updates = req.body

  const index = books.findIndex(b => b.isbn === isbn)
  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' })
  }

  const book = books[index]

  books[index] = { ...book, ...updates }

  res.json(books[index])
})

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})
