import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import './Navbar.css'

export default function Navbar() {
    const { accessToken, loading, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await logout()
            navigate('/')
        } catch (error) {
            console.error('Logout failed:', error)
            navigate('/')
        }
    }

    return (
        <nav className="site-nav">
            <NavLink className="site-brand" to="/">HOMEPROJECT</NavLink>
            <div className="nav-user">
                <span>Felhasználó</span>
                <div className="nav-user-links">
                    {!loading && !accessToken && <>
                        <NavLink to="/register">Regisztráció</NavLink>
                        <NavLink to="/login">Bejelentkezés</NavLink>
                    </>}
                    {!loading && accessToken && <>
                        <NavLink to="/profil">Profil</NavLink>
                        <button type="button" className="nav-logout" onClick={handleLogout}>Kijelentkezés</button>
                    </>}
                </div>
            </div>
        </nav>
    )
}
