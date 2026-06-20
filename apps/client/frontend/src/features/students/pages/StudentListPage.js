import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/studentService';
export function StudentListPage() {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
    useEffect(() => {
        fetchStudents();
    }, [pagination.page, search]);
    const fetchStudents = async () => {
        setLoading(true);
        try {
            const response = await getStudents(pagination.page, pagination.limit, search);
            setStudents(response.students);
            setPagination(response.pagination);
        }
        catch (err) {
            setError(err.message || 'Failed to fetch students');
        }
        finally {
            setLoading(false);
        }
    };
    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this student?'))
            return;
        try {
            await deleteStudent(id);
            fetchStudents();
        }
        catch (err) {
            setError(err.message || 'Failed to delete student');
        }
    };
    return (_jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Students" }), _jsx("button", { onClick: () => navigate('/students/new'), className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: "Add Student" })] }), _jsx("div", { className: "mb-4", children: _jsx("input", { type: "text", placeholder: "Search students...", value: search, onChange: (e) => setSearch(e.target.value), className: "border px-3 py-2 rounded w-64" }) }), error && _jsx("div", { className: "bg-red-100 text-red-700 p-3 rounded mb-4", children: error }), loading ? (_jsx("div", { children: "Loading..." })) : (_jsxs("table", { className: "min-w-full bg-white border", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b", children: [_jsx("th", { className: "p-3 text-left", children: "Name" }), _jsx("th", { className: "p-3 text-left", children: "Admission No." }), _jsx("th", { className: "p-3 text-left", children: "Class" }), _jsx("th", { className: "p-3 text-left", children: "Section" }), _jsx("th", { className: "p-3 text-left", children: "Parent" }), _jsx("th", { className: "p-3 text-left", children: "Actions" })] }) }), _jsx("tbody", { children: students.map((student) => (_jsxs("tr", { className: "border-b", children: [_jsx("td", { className: "p-3", children: student.fullName }), _jsx("td", { className: "p-3", children: student.admissionNumber }), _jsx("td", { className: "p-3", children: student.classId?.className }), _jsx("td", { className: "p-3", children: student.sectionId?.sectionName }), _jsx("td", { className: "p-3", children: student.parentName }), _jsxs("td", { className: "p-3", children: [_jsx("button", { onClick: () => navigate(`/students/${student._id}`), className: "text-blue-600 mr-2", children: "View" }), _jsx("button", { onClick: () => navigate(`/students/${student._id}/edit`), className: "text-green-600 mr-2", children: "Edit" }), _jsx("button", { onClick: () => handleDelete(student._id), className: "text-red-600", children: "Delete" })] })] }, student._id))) })] })), _jsxs("div", { className: "mt-4 flex justify-between", children: [_jsx("button", { disabled: pagination.page === 1, onClick: () => setPagination({ ...pagination, page: pagination.page - 1 }), className: "px-3 py-1 border rounded disabled:opacity-50", children: "Previous" }), _jsxs("span", { children: ["Page ", pagination.page] }), _jsx("button", { disabled: pagination.page * pagination.limit >= pagination.total, onClick: () => setPagination({ ...pagination, page: pagination.page + 1 }), className: "px-3 py-1 border rounded disabled:opacity-50", children: "Next" })] })] }));
}
