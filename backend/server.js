const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const session = require('express-session');

const app = express();

// --- 1. MIDDLEWARE ---
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true 
}));
app.use(express.json()); 

// --- 2. SESSION CONFIGURATION ---
app.use(session({
    key: "userId",
    secret: "st_luke_hospital_core_secret", 
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 60 * 60 * 24 * 1000, // 24 Hours
        sameSite: "lax",
        secure: false, // Set to true if using HTTPS/Production
    },
}));

// --- 3. DATABASE CONNECTION ---
const db = mysql.createPool({
    host: "127.0.0.1", 
    user: "root",
    password: "", 
    database: "st_luke_hospital", 
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log("✅ Database Pool Initialized.");

// --- 4. AUTHENTICATION ROUTES ---

// LOGIN: Establish Session
app.post('/api/login', (req, res) => {
    const { Username, Password } = req.body;
    
    const sql = `
        SELECT u.Username, u.EmployeeID, u.PostID 
        FROM users u 
        WHERE u.Username = ? AND u.Password = ?`;
        
    db.query(sql, [Username, Password], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        if (results.length > 0) {
            req.session.user = {
                Username: results[0].Username,
                PostID: results[0].PostID
            }; 
            
            return res.status(200).json({ 
                loggedIn: true,
                user: results[0].Username, 
                postID: results[0].PostID 
            });
        } else {
            return res.status(401).json({ error: "Invalid credentials" });
        }
    });
});

// SESSION CHECK
app.get('/api/login', (req, res) => {
    if (req.session.user) {
        res.status(200).json({ 
            loggedIn: true, 
            user: req.session.user.Username, 
            postID: req.session.user.PostID   
        });
    } else {
        res.status(200).json({ loggedIn: false });
    }
});

// LOGOUT
app.get('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ error: "Logout failed" });
        res.clearCookie('userId');
        res.status(200).json({ message: "Logged out" });
    });
});

// --- 5. STAFF MANAGEMENT ---

// GET ALL STAFF
// FIX: We explicitly select p.DepId here. Without this, s.DepId in React is undefined.
app.get('/api/staff', (req, res) => {
    const sql = `
        SELECT 
            s.*, 
            p.PostTitle, 
            p.DepId, 
            d.DepName, 
            r.Salary, 
            r.HireDate 
        FROM staff s 
        LEFT JOIN post p ON s.PostID = p.PostID 
        LEFT JOIN department d ON p.DepId = d.DepId
        LEFT JOIN recruitment r ON s.EmployeeID = r.EmployeeID
        ORDER BY s.EmployeeID DESC`;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// ONBOARD STAFF
app.post('/api/staff', (req, res) => {
    const { FirstName, LastName, Gender, DOB, Email, Phone, Address, PostID, HireDate, Salary } = req.body;
    
    const sqlStaff = `INSERT INTO staff (FirstName, LastName, Gender, DOB, Email, Phone, Address, PostID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sqlStaff, [FirstName, LastName, Gender, DOB, Email, Phone, Address, PostID], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const newID = result.insertId;
        const recruitSql = `INSERT INTO recruitment (EmployeeID, HireDate, Salary, Status) VALUES (?, ?, ?, 'Active')`;
        db.query(recruitSql, [newID, HireDate, Salary], (rErr) => {
            if (rErr) return res.status(500).json({ error: rErr.message });
            res.status(200).json({ message: "Staff onboarded successfully" });
        });
    });
});

// DELETE STAFF
app.delete('/api/staff/:id', (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM recruitment WHERE EmployeeID = ?", [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        db.query("DELETE FROM staff WHERE EmployeeID = ?", [id], (err2) => {
            if (err2) return res.status(500).json({ error: err2.message });
            res.json({ message: "Staff record removed." });
        });
    });
});

// --- 6. UTILITIES & ADMIN ROUTES ---

app.get('/api/department', (req, res) => {
    db.query("SELECT * FROM department ORDER BY DepName ASC", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/department', (req, res) => {
    const { DepName } = req.body;
    db.query("INSERT INTO department (DepName) VALUES (?)", [DepName], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Department added" });
    });
});

app.get('/api/post', (req, res) => {
    const sql = `SELECT p.*, d.DepName FROM post p LEFT JOIN department d ON p.DepId = d.DepId`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/post', (req, res) => {
    const { PostTitle, DepId } = req.body;
    db.query("INSERT INTO post (PostTitle, DepId) VALUES (?, ?)", [PostTitle, DepId], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Job post created" });
    });
});

app.post('/api/register', (req, res) => {
    const { Username, Password, EmployeeID, PostID } = req.body;
    const sql = `INSERT INTO users (Username, Password, EmployeeID, PostID) VALUES (?, ?, ?, ?)`;
    db.query(sql, [Username, Password, EmployeeID, PostID], (err) => {
        if (err) return res.status(500).json({ error: "Registration failed" });
        res.status(200).json({ message: "User created" });
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server listening on ${PORT}`));