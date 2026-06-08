import {useState, useEffect, useContext} from "react";
import { useParams, useNavigate } from 'react-router-dom';
import api from "../services/api";
import {AuthContext} from '../AuthContext.jsx';

export default function UserDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);

    const fetchUserDetails = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await api.get(`/users/${id}`);
            setUser(response.data.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch user details"
            );
        } finally {
            setLoading(false);
        }   
    };
    
    useEffect(() => {
        fetchUserDetails();
    }
    , [id]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">  
                <button onClick={() => navigate("/User")} > Back </button>
                <h1 className="text-2xl font-bold mb-4">
                    User Details
                </h1>
                <button onClick={handleLogout} className="mb-4 px-4 py-2 bg-green-500 text-white rounded-md cursor-pointer">        

                    Logout
                </button>
            </div>
            {user ? (
                <div className="p-4 border rounded-md shadow-sm">
                    <h2 className="text-lg font-semibold mb-2">{user.name}</h2>     
                    <p className="mb-1"><strong>Email:</strong> {user.email}</p>
                    <p><strong>Age:</strong> {user.age}</p>
                </div>
            ) : (
                <p>User not found</p>
            )}
        </div>
    );
}