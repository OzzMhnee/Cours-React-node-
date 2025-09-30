const express = require('express');
const cors = require('cors');
const mysql2 = require('mysql2');
const app = express();

const port = 8081;

const corsOptions = {
    origin: [
        'http://localhost:3000',
        'http://localhost:8081',
    ],
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    headers: 'Content-Type,Authorization',
    credentials: true, // allow cookies to be sent with requests
};

const database = mysql2.createConnection({
    host: 'localhost', // Adresse IP ou nom de domaine du serveur MySQL
    user: 'root', // Nom d'utilisateur pour se connecter à la base de données
    password: 'password', // Mot de passe pour se connecter à la base de données
    database: 'crudnode' // Nom de la base de données à utiliser
});

app.get('/', (req, res) => {
    // res.json("Hello to you from backend!")
    const sql = "SELECT * FROM student";
    database.query(sql, (err, data) => {
        // if (err) throw err;
        if (err) return res.json("Error while getting data.");
        return res.json(data);
    })
});

app.listen(port, () => {
    console.log("Server running on port " + port);
});