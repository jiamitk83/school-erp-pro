import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTeacher } from '../services/teacherService';
export function TeacherDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        if (id) {
            fetchTeacher();
        }
    }, [id]);
    const fetchTeacher = async () => {
        setLoading(true);
        try {
            const data = await getTeacher(id);
            setTeacher(data);
        }
        catch (err) {
            setError(err.message || 'Failed to fetch teacher');
        }
        finally {
            setLoading(false);
        }
    };
    if (loading)
        return _jsx("div", { className: "p-6", children: "Loading..." });
    if (error)
        return _jsx("div", { className: "p-6 text-red-600", children: error });
    if (!teacher)
        return _jsx("div", { className: "p-6", children: "Teacher not found" });
    return (_jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Teacher Details" }), _jsx("button", { onClick: () => navigate(`/teachers/${teacher._id}/edit`), className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: "Edit" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Full Name:" }), _jsx("p", { children: teacher.fullName })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Employee ID:" }), _jsx("p", { children: teacher.employeeId })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Email:" }), _jsx("p", { children: teacher.email })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Mobile:" }), _jsx("p", { children: teacher.mobileNumber })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Qualification:" }), _jsx("p", { children: teacher.qualification })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Experience:" }), _jsxs("p", { children: [teacher.experience, " years"] })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Joining Date:" }), _jsx("p", { children: new Date(teacher.joiningDate).toLocaleDateString() })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Subjects:" }), _jsx("p", { children: (teacher.subjectIds || []).map((s) => s.subjectName).join(', ') || 'N/A' })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Assigned Classes:" }), _jsx("p", { children: (teacher.classIds || []).map((c) => c.className).join(', ') || 'N/A' })] }), _jsxs("div", { className: "col-span-2", children: [_jsx("label", { className: "font-semibold", children: "Address:" }), _jsx("p", { children: teacher.address || 'N/A' })] }), _jsxs("div", { children: [_jsx("label", { className: "font-semibold", children: "Status:" }), _jsx("p", { children: teacher.status })] })] })] }));
}
