import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const init = async () => {
            try {
                const response = await apiClient.get('/auth/me');
                setUser(response.data.data.user);
            }
            catch {
                setUser(null);
            }
            finally {
                setIsLoading(false);
            }
        };
        init();
    }, []);
    const login = async (email, password) => {
        const response = await apiClient.post('/auth/login', { email, password });
        setUser(response.data.data.user);
        setAccessToken(response.data.data.accessToken);
    };
    const logout = async () => {
        await apiClient.post('/auth/logout');
        setUser(null);
        setAccessToken(null);
    };
    return (_jsx(AuthContext.Provider, { value: { user, isLoading, login, logout, accessToken }, children: children }));
}
export function useAuthContext() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext must be used within AuthProvider');
    }
    return context;
}
