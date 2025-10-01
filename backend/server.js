const express = require('express'); // importe le framework Express pour créer le seveur web
const cors = require('cors'); // Importe le middleware CORS pour gérer les autorisations cross-origin
const mysql = require('mysql2'); // Importe le module Mysql pour se connecter à la base de données
const app = express(); // Crée une instance de l'application Express

const port = 8081; // Définit le port sur lequel le serveur va écouter

const corsOptions = {
    origin: [
        'http://localhost:3000', // autorise les requêtes venant du frontend React
        'http://localhost:8081', // autorise les requêtes venant du backend lui-même
    ],
    optionsSuccessStatus: 200, // Pour compatibilité avec certains navigateurs anciens et smart TV
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', //Méthodes HTTP autorisées
    headers: 'Content-Type,Authorization', // Headers autorisés
    credentials: true, // Autorise l'envoi de cookies avec les requêtes
};

app.use(express.json()); // Permet à Express de lire le corps des requêtes en JSON
app.use(cors(corsOptions)); // Applique le middleware CORS avec les options définies

const database = mysql.createConnection({
    host: 'localhost', // Adresse IP ou nom de domaine du serveur MySQL
    user: 'root', // Nom d'utilisateur pour se connecter à la base de données
    password: '', // Mot de passe pour se connecter à la base de données
    database: 'crudnode' // Nom de la base de données à utiliser
});

app.get('/', (req, res) => {  // Route GET pour récupérer tous les étudiants
    const sql = "SELECT * FROM student"; // Requête SQL pour sélectionner tous les étudiants
    database.query(sql, (err, data) => { // Exécute la requête SQL
        if (err) {
            return res.status(500).json({ error: "Erreur lors de la récupération des étudiants." });
        }
        return res.json(data); // Renvoie la liste des étudiants en JSON
    });
});

app.get('/student/:id', (req, res) => { // Route GET pour récupérer un étudiant par son id
    const { id } = req.params; // Récupère l'id depuis les paramètres de l'URL
    const sql = "SELECT * FROM student WHERE id = ?"; // Requête SQL pour sélectionner l'étudiant
    database.query(sql, [id], (err, data) => { // Execute la requête SQL avec l'id
        if (err) {
            return res.status(500).json({ error: "Erreur lors de la récupération de l'étudiant." });
        }
        if (data.length === 0) { // Si aucun étudiant est trouvé
            return res.status(404).json({ error: "Étudiant non trouvé." });
        }
        return res.json(data[0]); // Renvoi l'etudiant trouvé en JSON
    });
});

app.post('/create', (req, res) => { // Route POST pour créer un nouvel étudiant 
    const { name, email } = req.body; // Récupère le nom et l'email depuis le corps de la requête
    const sql = "INSERT INTO student (name, email) VALUES (?, ?)"; // Requête DSL pour ajouter un étudiant 
    database.query(sql, [name, email], (err) => { // Exécute la requête zSQL avec les valeurs 
        if (err) {
            return res.status(500).json({ error: "Erreur lors de la création de l'étudiant." });
        }
        return res.status(201).json({ message: "Étudiant créé avec succès." });
    });
});

app.put('/update/:id', (req, res) => { // Route PUT pour mettre à jour un étudiant existant 
    const { id } = req.params; // Récupère l'id depuis les paramètres de l'URL
    const { name, email } = req.body; // Récupère le nom et l'email depuis le corps de la requête 
    const sql = "UPDATE student SET name = ?, email = ? WHERE id = ?" // Requête SQL pour le mettre à jour
    database.query(sql, [name, email, id], (err) => { // 
        if (err) {return res.status(500).json({ error : "Erreur lors d ela mise à jour"})}
        return res.status(200).json({ message : "Etudiant mis à jour avec succès"})
    });
});

app.delete('/delete/:id', (req, res) => { // Route DELETE pour supprimer un étudiant
    const { id } = req.params; // Récupération de l'id
    const sql = "DELETE FROM student WHERE id = ?"; 
    database.query(sql, [id], (err) => {
        if (err) { return res.status(500).json({ error: "Erreur lors de la suppression de l'étudiant"})}
        return res.status(200).json({ message : "Etudiant supprimé avec succès"});
    });
}); 

app.listen(port, () => { // Démarre le seveur sur le port défini
    console.log("Server running on port " + port); // Affichage de ce message en console
});