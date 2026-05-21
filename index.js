const express = require('express');
const cors = require('cors'); // ← Importar CORS aquí
const path = require('path'); // ← Importar path para servir archivos
const app = express();

app.use(express.json());
app.use(cors()); // ← Activar CORS aquí

// Endpoint de prueba
app.get('/', (req, res) => {
  res.send('API de Biblioteca Digital funcionando correctamente');
});

// Arreglo temporal para guardar usuarios
let users = [];

// Arreglo temporal para guardar libros
let books = [
  { id: 1, title: 'Cien Años de Soledad', author: 'Gabriel García Márquez' },
  { id: 2, title: 'Don Quijote', author: 'Miguel de Cervantes' }
];

// Endpoint para registrar usuarios
app.post('/users/register', (req, res) => {
  const { name, email } = req.body;
  users.push({ name, email });
  res.json({ message: `Usuario ${name} registrado con éxito`, email });
});

// Endpoint para ver todos los usuarios registrados
app.get('/users', (req, res) => {
  res.json(users);
});

// Endpoint para listar libros
app.get('/books', (req, res) => {
  res.json(books);
});

// Endpoint para agregar libros
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1, // ID automático
    title,
    author
  };
  books.push(newBook);
  res.json({ message: `Libro ${title} agregado con éxito`, book: newBook });
});

// Endpoint para crear préstamos
app.post('/loans', (req, res) => {
  const { userId, bookId } = req.body;
  res.json({
    message: `Préstamo confirmado para usuario ${userId}`,
    bookId,
    dueDate: '2026-06-01'
  });
});

// Servir el archivo HTML desde el servidor
app.get('/pagina', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
