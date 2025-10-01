import React, { useState, useEffect } from 'react'
import axios from 'axios' // Importe axios pour les requêtes HTTP
import { Link } from 'react-router-dom';

function Student () {
    const [student, setStudent] = useState([]); // Déclare l'état "student" pour stocker la liste des étudiants

    useEffect(() => { // useEffect s'exécute au montage du composant (une seule fois)// useEffect s'exécute au montage du composant (une seule fois)
        axios.get('http://localhost:8081/') // Fait une requête GET vers le backend pour récupérer tous les étudiants
        .then(res => setStudent(res.data))  // Met à jour l'état "student" avec les données reçues
        .catch(err => console.log(err)); // Affiche une erreur en cas d'échec de la requête
    }, [])  // Le tableau vide signifie que l'effet ne s'exécute qu'une fois au montage

    // Exemple de useEffect alternatif pour gérer différentes structures de données
    // useEffect(() => {
    //     axios.get('http://localhost:8081/')
    //         .then(res => {
    //             console.log(res.data); // Affiche la structure des données reçues
    //             // Si res.data est un objet, adapte la ligne suivante :
    //             // Exemple : setStudent(res.data.students) si ton tableau s'appelle 'students'
    //             setStudent(Array.isArray(res.data) ? res.data : res.data.students || []);
    //         })
    //         .catch(err => console.log(err));
    // }, []);

    const handleDelete = (id) => {
        if (window.confirm("Voulez-vous vraiment supprimer cet élève ?")) { 
            axios.delete(`http://localhost:8081/delete/${id}`) // Requête DELETE vers le backend
                // Met à jour la liste localement en retirant l'étudiant supprimé :
                // Pour chaque étudiant 's' dans le tableau 'student', on garde seulement ceux dont l'id est différent de l'id supprimé.
                // Cela permet d'afficher la nouvelle liste sans recharger la page.
                .then(() => {setStudent(student.filter(s => s.id !== id))}) 
                .catch(err =>console.log(err));
        }
    }

    return (
        <div className='p-5 d-flex vh-10 bg-secondary justify-content-center align-items-center'>
            <div className="w-50 bg-white rounded">
                <Link to="/create" className='btn btn-success'>Ajouter</Link>
                <table className='table'>
                    <thead>
                        <tr>
                            <th>Nom : </th>
                            <th>Email : </th>
                            <th>Actions : </th>
                        </tr>
                    </thead>
                    <tbody>
                        { student.map((data, i) => (
                            <tr className='align-middle' key={i}>
                                <td >{data.name}</td>
                                <td>{data.email}</td>
                                <td>
                                    <Link to={`update/${data.id}`} className='btn btn-primary m-2'>Modifier</Link>
                                    <button
                                        className='btn btn-danger'
                                        onClick={() => handleDelete(data.id)} >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Student;