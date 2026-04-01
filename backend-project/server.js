const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// 1. MIDDLEWARE
app.use(cors());
app.use(express.json());

// 2. DATABASE CONNECTION
const db = mysql.createPool({
    host: '127.0.0.1', 
    user: 'root',
    password: '', 
    database: 'cwsms',
    waitForConnections: true,
    connectionLimit: 10
}).promise();

// --- AUTHENTICATION ROUTES ---
/*
app.post('/api/signup', async (req, res) => {
    const { fullName, username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = "INSERT INTO users (fullName, username, password) VALUES (?, ?, ?)";
        await db.query(sql, [fullName, username, hashedPassword]);
        res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        res.status(500).json({ error: "Signup failed" });
    }
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
        if (rows.length === 0) return res.status(404).json({ error: "User not found" });
        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });
        res.json({ id: user.id, fullName: user.fullName, username: user.username });
    } catch (err) {
        res.status(500).json(err);
    }
});
*/

// --- MY SYSTEM ROUTES ---

app.get('/api/dashboard/stats', async (req, res) => {
    try {
        const [revenue] = await db.query("SELECT SUM(AmountPaid) as total FROM servicepackage");
        const [washes] = await db.query("SELECT COUNT(*) as count FROM servicepackage WHERE DATE(ServiceDate) = CURDATE()");
        const [cars] = await db.query("SELECT COUNT(*) as count FROM car");
        res.json({ totalRevenue: revenue[0].total || 0, activeWashes: washes[0].count || 0, totalCars: cars[0].count || 0 });
    } catch (err) { res.status(500).json(err); }
});

app.post('/api/cars', async (req, res) => {
    const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;
    const sql = "INSERT INTO car (PlateNumber, CarType, CarSize, DriverName, PhoneNumber) VALUES (?, ?, ?, ?, ?)";
    try {
        await db.query(sql, [PlateNumber.toUpperCase(), CarType, CarSize, DriverName, PhoneNumber]);
        res.json({ message: "Vehicle Registered" });
    } catch (err) { res.status(500).json(err); }
});

app.get('/api/cars', async (req, res) => {
    try {
        const [result] = await db.query("SELECT * FROM car ORDER BY PlateNumber ASC");
        res.json(result);
    } catch (err) { res.status(500).json(err); }
});

app.post('/api/packages', async (req, res) => {
    const {PackageName, PackageDescription, PackagePrice} = req.body;
    const sql = "INSERT INTO package (PackageName, PackageDescription, PackagePrice) VALUES (?, ?, ?)";
    try {
        await db.query(sql, [PackageName, PackageDescription, PackagePrice]);
        res.json({ message: "Package Added" });
    } catch (err) { res.status(500).json(err); }
});

app.get('/api/packages', async (req, res) => {
    try {
        const [result] = await db.query("SELECT * FROM package");
        res.json(result);
    } catch (err) { res.status(500).json(err); }
});

app.post('/api/services', async (req, res) => {
    const { PlateNumber, PackageNumber, ServiceDate } = req.body;
    const sql = "INSERT INTO servicepackage (PlateNumber, PackageNumber, ServiceDate, AmountPaid) VALUES (?, ?, ?, 0)";
    try {
        await db.query(sql, [PlateNumber.toUpperCase(), PackageNumber, ServiceDate]);
        res.json({ message: "Wash Assigned" });
    } catch (err) { res.status(500).json(err); }
});

// Retrieves the active queue for ServiceRecord.js
app.get('/api/services', async (req, res) => {
    try {
        const sql = `SELECT sp.*, p.PackageName FROM servicepackage sp 
                     JOIN package p ON sp.PackageNumber = p.PackageNumber 
                     WHERE sp.AmountPaid = 0 ORDER BY sp.ServiceNumber DESC`;
        const [result] = await db.query(sql);
        res.json(result);
    } catch (err) { res.status(500).json(err); }
});

app.get('/api/reports/daily', async (req, res) => {
    const sql = `SELECT sp.*, p.PackageName FROM servicepackage sp 
                 JOIN package p ON sp.PackageNumber = p.PackageNumber 
                 WHERE sp.AmountPaid > 0 ORDER BY sp.PaymentDate DESC`;
    try {
        const [result] = await db.query(sql);
        res.json(result);
    } catch (err) { res.status(500).json(err); }
});

app.listen(5000, () => console.log("Server active at port 5000"));