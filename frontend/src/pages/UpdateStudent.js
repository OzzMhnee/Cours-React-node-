import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function UpdateStudent() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8081/student/${id}`)
            .then(res => {
                setName(res.data.name);
                setEmail(res.data.email);
            })
            .catch(err => console.log(err));
    }, [id]);

    function handleSubmit(e) {
        e.preventDefault();
        axios.put(`http://localhost:8081/update/${id}`, {name, email})
            .then(res => {
                console.log('Student ', res, ' was upgraded');
                navigate('/');
            })
            .catch(err => console.log(err));
    }; 

    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className="w-50 bg-white rounded p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Modifier l'étudiant</h2>
                    <div className="mb-2">
                        <label htmlFor='name'>Nom : </label>
                        <input 
                            type="text" 
                            placeholder="Entrez le nom de l'étudiant" 
                            className='form-control'
                            value={name}
                            onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="mb-2">
                        <label htmlFor='email'>Email : </label>
                        <input 
                            type="email" 
                            placeholder='Entrez son email' 
                            className='form-control'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <button 
                        type="submit" 
                        className="btn btn-success">
                        Soumettre
                    </button>
                </form>
            </div>
            
        </div>
    )
}

export default UpdateStudent