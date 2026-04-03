import { useState, useEffect } from "react";
import db from '../utils/db';
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import EditForm from "../components/EditForm";

export const Student = () => {
    const navigate = useNavigate();
    // set up state variable for student
    const [student, setStudent] = useState({});

    // id from the route params
    const { id } = useParams();

    // create a function to fetch student
    const fetchStudentById = async (studentId) => {
        const docRef = doc(db, "classlist", studentId);
        const docSnapshot = await getDoc(docRef);

        // check if the doc exists in firestore
        if (docSnapshot.exists()) {
            setStudent({
                id: docSnapshot.id,
                ...docSnapshot.data()
            });
        } else {
            alert('Student does not exist in our records! Please provide a valid student id');
            return null;
        }
    }

    useEffect(() => {
        fetchStudentById(id);
    }, [id]);
    
    const handleUpdate = async (updatedStudent) => {
        // document reference
        const docRef = doc(db, "classlist", id);

        try {
            await updateDoc(docRef, updatedStudent);
            navigate('/');
        } catch (err) {
            alert('Cannot update student at this time. Try again later.');
            console.error('Cannot update student at this time:', err);
        }
    }

    const DeleteButton = () => {
        return (
            <button onClick={handleDelete}>Delete Student?</button>
        );
    }

    const handleDelete = async () => {
        const docRef = doc(db, "classlist", id)
        const msg = 'Are you sure you want to delete?';

        try {
            if (window.confirm(msg)) {
                await deleteDoc(docRef);
                navigate('/');
            }
        } catch (err) {
            alert('Cannot delete student right now, try again later.');
            console.error('Cannot delete student right now:', err); 
        }
    }

    return (
        <div className="student">
            {student && (
                <>
                    <EditForm student={student} onUpdate={handleUpdate} />
                    <DeleteButton />
                </>
            )}
        </div>
    );
}

export default Student;