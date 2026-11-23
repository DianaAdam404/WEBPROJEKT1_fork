import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 5000,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
    const accessToken = sessionStorage.getItem('accessToken');
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const request = error.config;
        const isAuthRequest = /\/(login|reg|refresh-token|logout)(\/|$)/.test(request?.url || '');
        if (error.response?.status !== 401 || !request || request._retry || isAuthRequest) {
            return Promise.reject(error);
        }

        request._retry = true;
        try {
            const { data } = await api.post('/refresh-token');
            sessionStorage.setItem('accessToken', data.accessToken);
            request.headers.Authorization = `Bearer ${data.accessToken}`;
            return api(request);
        } catch (refreshError) {
            sessionStorage.removeItem('accessToken');
            window.dispatchEvent(new Event('auth:logout'));
            return Promise.reject(refreshError);
        }
    }
);

export default api;
