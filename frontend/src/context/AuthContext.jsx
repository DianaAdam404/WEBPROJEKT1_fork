import { useEffect, useMemo, useState } from 'react';
import api from '../api/axiosInstance';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        api.post('/refresh-token')
            .then(({ data }) => {
                sessionStorage.setItem('accessToken', data.accessToken);
                if (mounted) setAccessToken(data.accessToken);
            })
            .catch((error) => {
                if (error.response?.status !== 401) {
                    console.error('Unable to restore the session:', error);
                }
                sessionStorage.removeItem('accessToken');
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => {
            mounted = false;
        };
    }, []);

    useEffect(() => {
        const clearSession = () => setAccessToken(null);
        window.addEventListener('auth:logout', clearSession);
        return () => window.removeEventListener('auth:logout', clearSession);
    }, []);

    const value = useMemo(() => ({
        accessToken,
        loading,
        setSession(token) {
            sessionStorage.setItem('accessToken', token);
            setAccessToken(token);
        },
        async logout() {
            try {
                await api.post('/logout');
            } finally {
                sessionStorage.removeItem('accessToken');
                setAccessToken(null);
            }
        }
    }), [accessToken, loading]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
