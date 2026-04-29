// server.js
// Import required modules
const express = require('express'); // Express framework for handling HTTP requests
const mysql = require('mysql2'); // MySQL2 client for Node.js
const cors = require('cors'); // For web security

// Create an instance of express
const app = express();
app.use(cors());
app.use(express.json()); 
// Create a connection to the MySQL database
const db = mysql.createConnection({
    host: "localhost", // Database host
    user: "root",      // Database username
    password: "password", // Database password
    database: "curtdb" // Name of the database
});

// Define a route for the root URL '/'
app.get('/', (req, res) => {
    // Respond with a JSON message
    return res.json("From backend side");
});

// Define a route to fetch all items from the 'items' table
app.get('/items', (req, res) => {
    const sql = "select * from items"; // SQL query to select all items
    db.query(sql, (err, data) => { // Execute the SQL query
        if (err) return res.json(err); // If there's an error, return the error
        return res.json(data); // Otherwise, return the data as JSON
    })
});

app.get('/products', (req, res) => {
    const sql = "select * from products"; // SQL query to select all items
    db.query(sql, (err, data) => { // Execute the SQL query
        if (err) return res.json(err); // If there's an error, return the error
        return res.json(data); // Otherwise, return the data as JSON
    })
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = 'SELECT * FROM Users WHERE username = ? AND password = ?';
  db.query(sql, [username, password], (err, data) => {
    if (err) {
      res.status(500).json({ message: 'An error occurred while processing your request.' });
    } else {
      if (data.length > 0) {
        res.status(200).json({ message: 'Login successful' });
      } else {
        res.status(401).json({ message: 'Login failed. Invalid username or password.' });
      }
    }
  });
});

// Start the server and listen on port 8081
app.listen(8081, () => {
    console.log("listening");
});