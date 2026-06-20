import { jsx as _jsx } from "react/jsx-runtime";
import { AuthProvider } from '@/features/auth/components/AuthContext';
export function Providers({ children }) {
    return _jsx(AuthProvider, { children: children });
}
