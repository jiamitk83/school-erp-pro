import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation } from 'react-router-dom';
const items = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Students', to: '/students' },
    { label: 'Teachers', to: '/teachers' },
    { label: 'Attendance', to: '/attendance' },
    { label: 'Fees', to: '/fees' },
    { label: 'Examinations', to: '/examinations' },
    { label: 'Reports', to: '/reports' }
];
export function Sidebar() {
    const location = useLocation();
    return (_jsxs("aside", { className: "hidden h-[calc(100vh-0px)] w-64 shrink-0 border-r border-white/10 bg-black/20 px-4 py-5 md:block", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { className: "text-sm font-semibold text-white", children: "School ERP" }), _jsx("div", { className: "rounded-lg bg-white/10 px-2 py-1 text-[11px] text-white/70", children: "Admin" })] }), _jsx("nav", { className: "mt-6 space-y-2", children: items.map((it) => {
                    const active = location.pathname === it.to || (it.to !== '/' && location.pathname.startsWith(it.to + '/'));
                    return (_jsx(Link, { to: it.to, className: 'block rounded-xl px-3 py-2 text-sm font-medium transition ' +
                            (active
                                ? 'bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/30 text-white shadow-[0_12px_40px_-25px_rgba(99,102,241,0.6)]'
                                : 'text-white/70 hover:bg-white/5 hover:text-white'), children: it.label }, it.to));
                }) }), _jsx("div", { className: "mt-6 text-xs text-white/50", children: "Tip: Routes for Fees/Examinations/Reports can be added later." })] }));
}
