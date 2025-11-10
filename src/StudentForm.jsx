import { useState, useEffect } from 'react';

 function StudentForm({ addOrUpdate, studentToEdit, clearEdit }) {
  const [student, setStudent] = useState({ name: '', email: '', course: '' });

  useEffect(() => {
    if (studentToEdit) setStudent(studentToEdit);
  }, [studentToEdit]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addOrUpdate(student);
    setStudent({ name: '', email: '', course: '' });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 p-6 bg-blue-50 rounded-xl shadow-md"
    >
      <input
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
        className="border border-blue-200 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-300"
      />
      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
        className="border border-blue-200 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-300"
      />
      <input
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
        className="border border-blue-200 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-300"
      />
      <div className="flex space-x-3 justify-end">
        {studentToEdit && (
          <button
            type="button"
            onClick={clearEdit}
            className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          {studentToEdit ? 'Update' : 'Add'}
        </button>
      </div>
    </form>
  );
}
export default StudentForm;