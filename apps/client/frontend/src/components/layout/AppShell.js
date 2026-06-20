import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import '@/app/app-shell.css?inline';
export function AppShell({ children }) {
    return (_jsxs("div", { className: "appShell", children: [_jsx("div", { className: "appShell__sidebar", children: _jsx(Sidebar, {}) }), _jsxs("div", { className: "appShell__main", children: [_jsx(Header, {}), _jsx("main", { className: "appShell__content", children: children })] })] }));
}
