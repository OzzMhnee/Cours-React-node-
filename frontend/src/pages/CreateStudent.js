import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreateStudent() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        axios.post('http://localhost:8081/create', {name, email})
        .then(res => {
            console.log('Student ', res, ' was created');
            navigate('/');
        })
        .catch(err => console.log(err));
    };

    return (
        <div className='m-5 d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className="w-50 bg-white rounded p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Ajouter Etudiant</h2>
                    <div className="mb-2">
                        <label htmlFor='name'>Nom : </label>
                        <input 
                            type="text" 
                            placeholder='Entrez son nom' 
                            className='form-control'
                            onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="mb-2">
                        <label htmlFor='email'>Email : </label>
                        <input 
                            type="email" 
                            placeholder='Entrez son email' 
                            className='form-control'
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-success">Soumettre</button>
                </form>
            </div>
            
        </div>
    )
}

export default CreateStudent