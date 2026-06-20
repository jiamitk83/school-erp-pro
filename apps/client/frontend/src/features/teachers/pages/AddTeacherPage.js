import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTeacher } from '../services/teacherService';
export function AddTeacherPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        employeeId: '',
        email: '',
        mobileNumber: '',
        qualification: '',
        experience: 0,
        subjectIds: [],
        classIds: [],
        joiningDate: '',
        address: '',
        status: 'active'
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: name === 'experience' ? parseInt(value) || 0 : value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await createTeacher(formData);
            navigate('/teachers');
        }
        catch (err) {
            setError(err.message || 'Failed to create teacher');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "p-6", children: [_jsx("h1", { className: "text-2xl font-bold mb-4", children: "Add Teacher" }), error && _jsx("div", { className: "bg-red-100 text-red-700 p-3 rounded mb-4", children: error }), _jsxs("form", { onSubmit: handleSubmit, className: "max-w-lg", children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Full Name" }), _jsx("input", { name: "fullName", value: formData.fullName, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Employee ID" }), _jsx("input", { name: "employeeId", value: formData.employeeId, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Email" }), _jsx("input", { name: "email", type: "email", value: formData.email, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Mobile Number" }), _jsx("input", { name: "mobileNumber", value: formData.mobileNumber, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Qualification" }), _jsx("input", { name: "qualification", value: formData.qualification, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Experience (years)" }), _jsx("input", { name: "experience", type: "number", min: "0", value: formData.experience, onChange: handleChange, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Joining Date" }), _jsx("input", { name: "joiningDate", type: "date", value: formData.joiningDate, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Address" }), _jsx("input", { name: "address", value: formData.address, onChange: handleChange, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Status" }), _jsxs("select", { name: "status", value: formData.status, onChange: handleChange, className: "w-full border px-3 py-2 rounded", children: [_jsx("option", { value: "active", children: "Active" }), _jsx("option", { value: "inactive", children: "Inactive" })] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "submit", disabled: loading, className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50", children: loading ? 'Saving...' : 'Save' }), _jsx("button", { type: "button", onClick: () => navigate('/teachers'), className: "border px-4 py-2 rounded", children: "Cancel" })] })] })] }));
}
