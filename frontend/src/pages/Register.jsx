import { useContext, useState } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {AuthContext} from '../AuthContext.jsx';

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await api.post('/auth/register', { name, email, password, age });
            login(response.data.token);
            navigate('/user');
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred');
        }
    };


    return (
        <section className="w-full max-w-md p-6 m-auto bg-white rounded-md shadow-md">
            <h1 className="text-3xl font-semibold text-center text-gray-700">Create an account</h1> 
            <form className="mt-6" onSubmit={handleSubmit}>
                <div className="mb-2">
                    <label htmlFor="name" className="block text-sm text-gray-800">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-2">
                    <label htmlFor="email" className="block text-sm text-gray-800">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-2">
                    <label htmlFor="password" className="block text-sm text-gray-800">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-2">
                    <label htmlFor="age" className="block text-sm text-gray-800">Age</label>
                    <input

                        type="number"
                        id="age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder:text-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full px-4 py-2 mt-4 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Register
                </button>
                <p className="mt-4 text-sm text-center text-gray-600">
                    Already have an account? <a href="/" className="text-blue-500 hover:underline">Sign in</a>
                </p>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </form>
        </section>
    )
}