import api from '../api/axiosInstance'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function RegForm() {
    const navigate = useNavigate();
    const [formdata, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        phone: '',
        profileimage: ''
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formdata, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        if (formdata.password !== formdata.confirmPassword) {
            setError('A jelszavak nem egyeznek meg');
            return;
        }
        setLoading(true);
        try {
            const { confirmPassword: _confirmPassword, ...registrationData } = formdata;
            await api.post('/reg', registrationData);
            setMessage('Sikeres regisztráció. Most már bejelentkezhetsz.');
            setTimeout(() => navigate('/login'), 1000);
        } catch (error) {
            setError(error.response?.data?.error || 'Sikertelen regisztráció. Próbáld újra később.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-card">
            <h2>Regisztráció</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input type="email" onChange={handleChange} id="email" name="email" maxLength="50" autoComplete="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Jelszó:</label>
                    <input type="password" id="password" name="password" minLength="8" autoComplete="new-password" required onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label htmlFor="confirmPassword">Jelszó megerősítése:</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" minLength="8" autoComplete="new-password" required onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label htmlFor="name">Név:</label>
                    <input type="text" id="name" name="name" maxLength="50" autoComplete="name" required onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Telefonszám:</label>
                    <input type="tel" id="phone" name="phone" autoComplete="tel" onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label htmlFor="profileimage">Profilkép URL (nem kötelező):</label>
                    <input type="url" id="profileimage" name="profileimage" onChange={handleChange} />
                </div>
                <button type="submit" disabled={loading}>{loading ? 'Regisztráció...' : 'Regisztráció'}</button>
                {error && <p className="form-error" role="alert">{error}</p>}
                {message && <p className="form-success" role="status">{message}</p>}
            </form>
            <p className="form-note">Van már fiókod? <Link to="/login">Jelentkezz be</Link></p>
        </section>
    );
}