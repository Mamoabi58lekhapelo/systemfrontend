import { useState, useEffect } from 'react';
import StudentForm from './StudentForm';
import StudentTable from './StudentTable';
import { getStudents, addStudent, updateStudent, deleteStudent } from './api';

 function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editStudent, setEditStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const { data } = await getStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const addOrUpdate = async (student) => {
    try {
      if (student.id) {
        await updateStudent(student.id, student);
      } else {
        const { data } = await addStudent(student);
        setStudents([...students, data]);
      }
      setEditStudent(null);
      fetchStudents();
    } catch {
      setError('Operation failed');
    }
  };
const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this student?')) {
    await deleteStudent(id);
    fetchStudents();
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50 p-6 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">💙 Student Management</h1>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="mb-6">
          <StudentForm
            addOrUpdate={addOrUpdate}
            studentToEdit={editStudent}
            clearEdit={() => setEditStudent(null)}
          />
        </div>

        {loading ? (
          <p className="text-center text-blue-600">Loading students...</p>
        ) : (
          <StudentTable
            students={students}
            onEdit={setEditStudent}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
function Home({ username }) {
  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#007acc" }}>
        Welcome, {username}!
      </h2>
      {/* Your existing CRUD component code here */}
    </div>
  );
}

export default Home;