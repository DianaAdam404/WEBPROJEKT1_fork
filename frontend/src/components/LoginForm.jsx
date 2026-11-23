import api from '../api/axiosInstance';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function LoginForm() {
    const { setSession } = useAuth();
    const navigate = useNavigate();
    const [formdata, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formdata, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/login', formdata);
            setSession(data.accessToken);
            navigate('/profil');
        } catch (error) {
            setError(error.response?.data?.error || 'Sikertelen bejelentkezés. Próbáld újra később.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-card">
            <h2>Bejelentkezés</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input type="email" onChange={handleChange} id="email" name="email" autoComplete="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Jelszó:</label>
                    <input type="password" id="password" name="password" autoComplete="current-password" required onChange={handleChange} />
                </div>
                <button type="submit" disabled={loading}>{loading ? 'Bejelentkezés...' : 'Bejelentkezés'}</button>
                {error && <p className="form-error" role="alert">{error}</p>}
            </form>
            <p className="form-note">Még nincs fiókod? <Link to="/register">Regisztrálj</Link></p>
        </section>
    );
}