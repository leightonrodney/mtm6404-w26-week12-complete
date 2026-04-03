import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import db from '../utils/db';

export const Add = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        studentNumber: ''
    });

    const handleChange = (e) => {
        setFormData((prevData) => {
            return {
                ...prevData,
                [e.target.name]: e.target.value
            };
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        // add doc
        const c = collection(db, 'classlist');
        addDoc(c, formData);


        // reset the form
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            studentNumber: ''
        })

        // go home
        navigate('/');
    }

    return (
        <div>
            <h1>Add Student</h1>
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
                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}

export default Add;