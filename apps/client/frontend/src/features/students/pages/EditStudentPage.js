import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudent, updateStudent } from '../services/studentService';
export function EditStudentPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        admissionNumber: '',
        dateOfBirth: '',
        gender: 'male',
        parentName: '',
        parentContact: '',
        address: '',
        status: 'active'
    });
    useEffect(() => {
        if (id) {
            fetchStudent();
        }
    }, [id]);
    const fetchStudent = async () => {
        setFetchLoading(true);
        try {
            const student = await getStudent(id);
            setFormData({
                fullName: student.fullName,
                admissionNumber: student.admissionNumber,
                dateOfBirth: student.dateOfBirth.split('T')[0],
                gender: student.gender,
                parentName: student.parentName,
                parentContact: student.parentContact,
                address: student.address || '',
                status: student.status
            });
        }
        catch (err) {
            setError(err.message || 'Failed to fetch student');
        }
        finally {
            setFetchLoading(false);
        }
    };
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await updateStudent(id, formData);
            navigate('/students');
        }
        catch (err) {
            setError(err.message || 'Failed to update student');
        }
        finally {
            setLoading(false);
        }
    };
    if (fetchLoading)
        return _jsx("div", { className: "p-6", children: "Loading..." });
    if (error && !formData.fullName)
        return _jsx("div", { className: "p-6 text-red-600", children: error });
    return (_jsxs("div", { className: "p-6", children: [_jsx("h1", { className: "text-2xl font-bold mb-4", children: "Edit Student" }), error && _jsx("div", { className: "bg-red-100 text-red-700 p-3 rounded mb-4", children: error }), _jsxs("form", { onSubmit: handleSubmit, className: "max-w-lg", children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Full Name" }), _jsx("input", { name: "fullName", value: formData.fullName, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Admission Number" }), _jsx("input", { name: "admissionNumber", value: formData.admissionNumber, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Date of Birth" }), _jsx("input", { name: "dateOfBirth", type: "date", value: formData.dateOfBirth, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Gender" }), _jsxs("select", { name: "gender", value: formData.gender, onChange: handleChange, className: "w-full border px-3 py-2 rounded", children: [_jsx("option", { value: "male", children: "Male" }), _jsx("option", { value: "female", children: "Female" }), _jsx("option", { value: "other", children: "Other" })] })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Parent Name" }), _jsx("input", { name: "parentName", value: formData.parentName, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Parent Contact" }), _jsx("input", { name: "parentContact", value: formData.parentContact, onChange: handleChange, required: true, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Address" }), _jsx("input", { name: "address", value: formData.address, onChange: handleChange, className: "w-full border px-3 py-2 rounded" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block mb-1", children: "Status" }), _jsxs("select", { name: "status", value: formData.status, onChange: handleChange, className: "w-full border px-3 py-2 rounded", children: [_jsx("option", { value: "active", children: "Active" }), _jsx("option", { value: "inactive", children: "Inactive" })] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "submit", disabled: loading, className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50", children: loading ? 'Saving...' : 'Update' }), _jsx("button", { type: "button", onClick: () => navigate('/students'), className: "border px-4 py-2 rounded", children: "Cancel" })] })] })] }));
}
