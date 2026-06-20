import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudent } from '../services/studentService';
export function StudentDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        if (id) {
            fetchStudent();
        }
    }, [id]);
    const fetchStudent = async () => {
        setLoading(true);
        try {
            const data = await getStudent(id);
            setStudent(data);
        }
        catch (err) {
            setError(err.message || 'Failed to fetch student');
        }
        finally {
            setLoading(false);
        }
    };
    if (loading)
        return _jsx("div", { className: "p-6", children: "Loading..." });
    if (error)
        return _jsx("div", { className: "p-6 text-red-600", children: error });
    if (!student)
        return _jsx("div", { className: "p-6", children: "Student not found" });
    return (_jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Student Details" }), _jsx("button", { onClick: () => navigate(`/students/${student._id}/edit`), className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: "Edit" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Full Name:" }), _jsx("p", { children: student.fullName })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Admission Number:" }), _jsx("p", { children: student.admissionNumber })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Date of Birth:" }), _jsx("p", { children: new Date(student.dateOfBirth).toLocaleDateString() })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Gender:" }), _jsx("p", { children: student.gender })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Class:" }), _jsx("p", { children: student.classId?.className })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Section:" }), _jsx("p", { children: student.sectionId?.sectionName })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Parent Name:" }), _jsx("p", { children: student.parentName })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Parent Contact:" }), _jsx("p", { children: student.parentContact })] }), _jsxs("div", { className: "col-span-2", children: [_jsx("label", { className: "font-semibold", children: "Address:" }), _jsx("p", { children: student.address || 'N/A' })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Status:" }), _jsx("p", { children: student.status })] })] })] }));
}
