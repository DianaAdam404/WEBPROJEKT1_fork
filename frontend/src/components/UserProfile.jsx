// User profil megjelenítése
import { useState, useEffect } from 'react';
import axiosInstance, { baseURL } from '../api/axiosInstance';



export default function UserProfile() {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const response = await axiosInstance.get('/users/profile'); // A szerver oldali /user/profile végpontot hívjuk meg
            setUser(response.data);
        } catch (error) {
            console.error('Hiba a felhasználó profiljának lekérésekor:', error);
            setError('Hiba a felhasználó profiljának lekérésekor');
        }
    };

    if (!user) {
        return <div>Adatbetöltés...</div>;

    }

    const cardStyle = {width: '400px', margin: '20px auto',
        padding: '20px', textAlign: 'center', backgroundColor: '#d9ed97',
        borderRadius: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    };

    return (
        <div style={cardStyle}>
            <h2>User Profile</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <img src={`${baseURL}/images/${user.profileimage}`} alt="Profile" width="150" />
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Role:</strong> {user.role}</p>

        </div>
    );
}
