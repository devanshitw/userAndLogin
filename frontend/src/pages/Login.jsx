import React, { useContext, useState } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {AuthContext} from '../AuthContext.jsx';

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            login(response.data.token);
            navigate('/user');
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="w-full max-w-md p-6 m-auto bg-white rounded-md shadow-md">
            <h1 className="text-3xl font-semibold text-center text-gray-700">Sign in</h1>
            <form className="mt-6" onSubmit={handleSubmit}>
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
                <button
                    type="submit"
                    className="w-full px-4 py-2 mt-4 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Sign in
                </button>
                <p className="mt-4 text-sm text-center text-gray-600">
                    New to Try API? <a href="/register" className="text-blue-500 hover:underline">Create an account</a>
                </p>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </form>
        </section>
    )
}