import { useState, useEffect, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import api from "../services/api";
import {AuthContext} from '../AuthContext.jsx';

export default function User() {
    const [users, setUsers] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/users", {
                params: {
                    page,
                    query: searchTerm.trim() || undefined,
                },
            });

            setUsers(response.data.data.results);
            setTotalPages(response.data.data.totalPages);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [page]);

    const handleSearch = () => {
        setPage(1);
        fetchUsers();
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold mb-4">
                    User List
                </h1>
                <button onClick={handleLogout} className="mb-4 px-4 py-2 bg-green-500 text-white rounded-md cursor-pointer">
                    Logout
                </button>
            </div>

            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-4 py-2 border rounded-md"
                />

                <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md cursor-pointer"
                >
                    Search
                </button>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p className="text-red-600">{error}</p>
            ) : users && users?.length !== 0 ? (
                <>
                <div className="space-y-3">
                    {users.map((user) => (
                        <div
                            key={user._id}
                            className="p-4 border rounded-md shadow-sm" onClick={() => navigate(`/user/${user._id}`)}
                        >
                            <h2 className="text-lg font-semibold">
                                {user.name}
                            </h2>

                            <p>{user.email}</p>
                            <p>Age: {user.age}</p>
                        </div>
                    ))}
                </div>
                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page <= 1}
                        className="px-4 py-2 bg-gray-300 rounded-md disabled:opacity-50 cursor-pointer"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={page >= totalPages}
                        className="px-4 py-2 bg-gray-300 rounded-md disabled:opacity-50 cursor-pointer"
                    >
                        Next
                    </button>
                </div>
                </>
            ) : (
                <p>No users found.</p>
            )}
        </div>
    );
}