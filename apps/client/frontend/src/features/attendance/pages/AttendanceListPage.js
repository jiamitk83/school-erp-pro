import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAttendance } from '../services/attendanceService';
export function AttendanceListPage() {
    const navigate = useNavigate();
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
    useEffect(() => {
        fetchAttendance();
    }, [selectedDate, pagination.page]);
    const fetchAttendance = async () => {
        setLoading(true);
        try {
            const response = await getAttendance(pagination.page, pagination.limit, selectedDate);
            setAttendance(response.attendance);
            setPagination(response.pagination);
        }
        catch (err) {
            setError(err.message || 'Failed to fetch attendance');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Attendance" }), _jsx("div", { className: "flex gap-2", children: _jsx("input", { type: "date", value: selectedDate, onChange: (e) => setSelectedDate(e.target.value), className: "border px-3 py-2 rounded" }) })] }), error && _jsx("div", { className: "bg-red-100 text-red-700 p-3 rounded mb-4", children: error }), loading ? (_jsx("div", { children: "Loading..." })) : (_jsxs("table", { className: "min-w-full bg-white border", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b", children: [_jsx("th", { className: "p-3 text-left", children: "Student" }), _jsx("th", { className: "p-3 text-left", children: "Class" }), _jsx("th", { className: "p-3 text-left", children: "Section" }), _jsx("th", { className: "p-3 text-left", children: "Date" }), _jsx("th", { className: "p-3 text-left", children: "Status" }), _jsx("th", { className: "p-3 text-left", children: "Actions" })] }) }), _jsx("tbody", { children: attendance.map((record) => (_jsxs("tr", { className: "border-b", children: [_jsx("td", { className: "p-3", children: record.studentId?.fullName }), _jsx("td", { className: "p-3", children: record.classId?.className }), _jsx("td", { className: "p-3", children: record.sectionId?.sectionName }), _jsx("td", { className: "p-3", children: new Date(record.date).toLocaleDateString() }), _jsx("td", { className: "p-3", children: record.status }), _jsx("td", { className: "p-3", children: _jsx("button", { onClick: () => navigate(`/attendance/${record._id}`), className: "text-blue-600", children: "View" }) })] }, record._id))) })] })), _jsxs("div", { className: "mt-4 flex justify-between", children: [_jsx("button", { disabled: pagination.page === 1, onClick: () => setPagination({ ...pagination, page: pagination.page - 1 }), className: "px-3 py-1 border rounded disabled:opacity-50", children: "Previous" }), _jsxs("span", { children: ["Page ", pagination.page] }), _jsx("button", { disabled: pagination.page * pagination.limit >= pagination.total, onClick: () => setPagination({ ...pagination, page: pagination.page + 1 }), className: "px-3 py-1 border rounded disabled:opacity-50", children: "Next" })] })] }));
}
