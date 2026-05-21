const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "bjd_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Ошибка БД:", err);
    return;
  }
  console.log("✅ Успешно подключено к базе данных MySQL (bjd_db)!");
});

// Регистрация
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;
  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      db.query("INSERT INTO students_rating (name, score) VALUES (?, 0)", [
        name,
      ]);
      res.status(201).json({ message: "Ок", user: { name, email } });
    },
  );
});

// Авторизация
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0)
        return res.status(400).json({ error: "Неверные данные" });
      res.json({ user: { name: results[0].name, email: results[0].email } });
    },
  );
});

// Получение рейтинга
app.get("/api/rating", (req, res) => {
  db.query(
    "SELECT name, score, badge FROM students_rating ORDER BY score DESC LIMIT 10",
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    },
  );
});

// Начисление баллов за тесты
app.post("/api/update-score", (req, res) => {
  const { name, points } = req.body;

  if (!name || points === undefined) {
    return res.status(400).json({ error: "Недостаточно данных" });
  }

  const sql = "UPDATE students_rating SET score = score + ? WHERE name = ?";
  db.query(sql, [points, name], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Баллы успешно начислены!" });
  });
});

app.listen(3000, () => console.log("🚀 Бэкенд запущен на порту 3000"));
