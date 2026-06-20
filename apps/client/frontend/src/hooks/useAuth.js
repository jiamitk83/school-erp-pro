import { useAuthContext } from '../features/auth/components/AuthContext';
export function useAuth() {
    return useAuthContext();
}
