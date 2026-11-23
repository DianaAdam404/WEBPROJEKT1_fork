import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import './UserAuth.css';

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        api.get('/profil')
            .then(({ data }) => {
                if (mounted) setProfile(data);
            })
            .catch((requestError) => {
                if (mounted) {
                    setError(requestError.response?.data?.error || 'A profil betöltése nem sikerült.');
                }
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => {
            mounted = false;
        };
    }, []);

    if (loading) return <p className="page-message">Profil betöltése...</p>;
    if (error) return <p className="page-message form-error" role="alert">{error}</p>;

    return (
        <section className="profile-card">
            <h1>Profil</h1>
            {profile?.profileimage && (
                <img className="profile-image" src={profile.profileimage} alt={`${profile.name} profilképe`} />
            )}
            <dl>
                <dt>Név</dt>
                <dd>{profile.name}</dd>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
                <dt>Telefonszám</dt>
                <dd>{profile.phone || 'Nincs megadva'}</dd>
                <dt>Regisztráció</dt>
                <dd>{profile.created ? new Date(profile.created).toLocaleDateString('hu-HU') : 'Nincs adat'}</dd>
            </dl>
        </section>
    );
}
