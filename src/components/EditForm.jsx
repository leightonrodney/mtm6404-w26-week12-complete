import { useState, useEffect } from "react";

export const EditForm = ({ student, onUpdate }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        studentNumber: ''
    })

    const handleChange = (e) => {
        setFormData((prevData) => {
            return {
                ...prevData,
                [e.target.name]: e.target.value
            };
        });
    }

    useEffect(() => {
        if (student) {
            setFormData({
                firstName: student.firstName || '',
                lastName: student.lastName || '',
                email: student.email || '',
                studentNumber: student.studentNumber || ''
            });
        }
    }, [student]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <input required type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
                </div>
                <div>
                    <input required type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
                </div>
                <div>
                    <input required type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                    <input type="text" name="studentNumber" placeholder="Student Number"  value={formData.studentNumber} onChange={handleChange} />
                </div>
                <button type="submit">Update Student</button>
            </form>
        </div>
    );
}

export default EditForm;