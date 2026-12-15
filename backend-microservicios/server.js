const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./guardian_db.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    correo TEXT UNIQUE NOT NULL,
    contrasena TEXT NOT NULL,
    rol TEXT NOT NULL,
    direccion TEXT DEFAULT ''
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS alertas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descripcion TEXT NOT NULL,
    ubicacion TEXT NOT NULL,
    estado TEXT DEFAULT 'ACTIVA',
    creadoPor TEXT NOT NULL
  )`);

  const stmt = db.prepare(`INSERT OR IGNORE INTO usuarios (nombre, correo, contrasena, rol, direccion) VALUES (?, ?, ?, ?, ?)`);
  stmt.run('Administrador', 'am.cornejo@duocuc.cl', '123456', 'Admin', 'Sede Central');
  stmt.run('Supervisor', 'ke.fariasm@duocuc.cl', '123456', 'Supervisor', 'Sector Norte');
  stmt.run('Operador', 'kevinfariasmena7@gmail.com', '123456', 'Operador', 'Sector Sur');
  stmt.run('Guardian Comunidad', 'guardian@duocuc.cl', '123456', 'Guardian', 'Las Rosas, Curacavi');
  stmt.finalize();
});

app.post('/api/auth/login', (req, res) => {
  const { correo, contrasena } = req.body;
  db.get(
    'SELECT id, nombre, correo, rol, direccion FROM usuarios WHERE lower(correo) = lower(?) AND contrasena = ?',
    [correo.trim(), contrasena.trim()],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(401).json({ error: 'Credenciales inválidas' });
      res.json(row);
    }
  );
});

app.post('/api/auth/register', (req, res) => {
  const { nombre, correo, contrasena, rol = 'Guardian', direccion = '' } = req.body;
  db.run(
    'INSERT INTO usuarios (nombre, correo, contrasena, rol, direccion) VALUES (?, ?, ?, ?, ?)',
    [nombre, correo.toLowerCase().trim(), contrasena.trim(), rol, direccion],
    function (err) {
      if (err) return res.status(400).json({ error: 'El correo ya existe' });
      res.status(201).json({ id: this.lastID, nombre, correo, rol, direccion });
    }
  );
});

app.put('/api/usuarios/:id', (req, res) => {
  const { nombre, direccion, contrasena } = req.body;
  db.run(
    'UPDATE usuarios SET nombre = COALESCE(?, nombre), direccion = COALESCE(?, direccion), contrasena = COALESCE(?, contrasena) WHERE id = ?',
    [nombre, direccion, contrasena, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

app.post('/api/auth/recover', (req, res) => {
  const { correo, nuevaContrasena } = req.body;
  db.run(
    'UPDATE usuarios SET contrasena = ? WHERE lower(correo) = lower(?)',
    [nuevaContrasena, correo.trim()],
    function (err) {
      if (err || this.changes === 0) return res.status(404).json({ error: 'Correo no encontrado' });
      res.json({ message: 'Contraseña actualizada correctamente' });
    }
  );
});

app.get('/api/alertas', (req, res) => {
  db.all('SELECT * FROM alertas ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/alertas', (req, res) => {
  const { titulo, descripcion, ubicacion, creadoPor } = req.body;
  db.run(
    'INSERT INTO alertas (titulo, descripcion, ubicacion, creadoPor) VALUES (?, ?, ?, ?)',
    [titulo, descripcion, ubicacion, creadoPor],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, titulo, descripcion, ubicacion, estado: 'ACTIVA', creadoPor });
    }
  );
});

app.put('/api/alertas/:id', (req, res) => {
  const { estado } = req.body;
  db.run('UPDATE alertas SET estado = ? WHERE id = ?', [estado, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

app.delete('/api/alertas/:id', (req, res) => {
  db.run('DELETE FROM alertas WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(3000, () => console.log('Microservicios ModoGuardian activos en http://localhost:3000'));
