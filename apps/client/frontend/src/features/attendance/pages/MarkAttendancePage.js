import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { markStudentAttendance } from '../services/attendanceService';
export function MarkAttendancePage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        studentId: '',
        classId: '',
        sectionId: '',
        date: new Date().toISOString().split('T')[0],
        status: 'present',
        remarks: ''
    });
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await markStudentAttendance(formData);
            navigate('/attendance');
        }
        catch (err) {
            setError(err.message || 'Failed to mark attendance');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "p-6", children: [_jsx("h1", { className: "text-2xl font-bold mb-4", children: "Mark Attendance" }), error && _jsx("div", { className: "bg-red-100 text-red-700 p-3 rounded mb-4", children: error }), _jsxs("form", { onSubmit: handleSubmit, className: "max-w-lg", children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Date" }), _jsx("input", { name: "date", type: "date", value: formData.date, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Status" }), _jsxs("select", { name: "status", value: formData.status, onChange: handleChange, className: "w-full border px-3 py-2 rounded", children: [_jsx("option", { value: "present", children: "Present" }), _jsx("option", { value: "absent", children: "Absent" }), _jsx("option", { value: "late", children: "Late" }), _jsx("option", { value: "excused", children: "Excused" }), _jsx("option", { value: "holiday", children: "Holiday" })] })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Remarks" }), _jsx("textarea", { name: "remarks", value: formData.remarks, onChange: handleChange, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "submit", disabled: loading, className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50", children: loading ? 'Saving...' : 'Save' }), _jsx("button", { type: "button", onClick: () => navigate('/attendance'), className: "border px-4 py-2 rounded", children: "Cancel" })] })] })] }));
}
