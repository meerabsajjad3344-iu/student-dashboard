export default function AddStudentForm({ onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    onAdd({ ...data, id: Date.now(), attendance: 0, grade: "-", status: "Active" });
    e.target.reset();
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
      <input className="page-search" name="name" placeholder="Name" required />
      <input className="page-search" name="email" type="email" placeholder="Email" required />
      <input className="page-search" name="course" placeholder="Course" required />
      <button className="add-student">Add Student</button>
    </form>
  );
}