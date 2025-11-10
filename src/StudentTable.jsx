 function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse rounded-xl overflow-hidden shadow-md">
        <thead className="bg-blue-200 text-blue-900">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Course</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-blue-100">
          {students.map((s) => (
            <tr key={s.id} className="hover:bg-blue-50 transition">
              <td className="px-4 py-2">{s.name}</td>
              <td className="px-4 py-2">{s.email}</td>
              <td className="px-4 py-2">{s.course}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(s)}
                  className="bg-blue-300 px-3 py-1 rounded-lg hover:bg-blue-400 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(s.id)}
                  className="bg-red-400 text-white px-3 py-1 rounded-lg hover:bg-red-500 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default StudentTable;