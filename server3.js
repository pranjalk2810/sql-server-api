const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json()); // read JSON body

// 🔌 Database connection (update password if needed)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root@123',
  database: 'users_db'
});

// connect to DB
db.connect((err) => {
  if (err) {
    console.log("DB connection failed:", err.message);
    return;
  }
  console.log("Connected to MySQL");
});

// ✅ API to create user
app.post('/create-user', (req, res) => {

  const { uname, email, mobile } = req.body; // get data from request

  // basic validation
  if (!uname || !email || !mobile) {
    return res.status(400).json({
      message: "uname, email and mobile are required"
    });
  }

  const sql = "INSERT INTO mas_users (uname, email, mobile) VALUES (?, ?, ?)";

  db.execute(sql, [uname, email, mobile], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json({
      message: "User created successfully",
      userId: result.insertId
    });
  });

});

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});