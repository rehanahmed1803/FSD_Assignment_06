import { useState } from "react";

function CourseDashboard() {
  const [courses, setCourses] = useState([
    { id: 1, name: "React Fundamentals", instructor: "Dr. Sharma", status: "Ongoing" },
    { id: 2, name: "Data Structures", instructor: "Prof. Mehta", status: "Completed" },
    { id: 3, name: "Database Systems", instructor: "Dr. Iyer", status: "Upcoming" },
    { id: 4, name: "Operating Systems", instructor: "Prof. Rao", status: "Ongoing" },
  ]);

  const [name, setName] = useState("");
  const [instructor, setInstructor] = useState("");
  const [status, setStatus] = useState("Upcoming");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name || !instructor) return;
    const newCourse = {
      id: courses.length + 1,
      name,
      instructor,
      status,
    };
    setCourses([...courses, newCourse]);
    setName("");
    setInstructor("");
    setStatus("Upcoming");
  };

  // Conditional styling based on status
  const getStatusBadge = (status) => {
    if (status === "Ongoing") return "badge bg-primary";
    if (status === "Completed") return "badge bg-success";
    return "badge bg-warning text-dark";
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Student Course Dashboard</h2>

      {/* Add Course Form */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Add New Course</h5>
          <form onSubmit={handleAdd} className="row g-2">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Course Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Instructor"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Upcoming</option>
                <option>Ongoing</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                Add
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Course List */}
      <div className="row">
        {courses.map((course) => (
          <div className="col-md-4 mb-3" key={course.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{course.name}</h5>
                <p className="card-text mb-2">
                  <strong>Instructor:</strong> {course.instructor}
                </p>
                {/* Conditional display of status */}
                <span className={getStatusBadge(course.status)}>
                  {course.status}
                </span>

                {course.status === "Completed" && (
                  <p className="text-success mt-2 mb-0">
                    ✓ You have finished this course
                  </p>
                )}
                {course.status === "Ongoing" && (
                  <p className="text-primary mt-2 mb-0">
                    📘 Currently enrolled
                  </p>
                )}
                {course.status === "Upcoming" && (
                  <p className="text-warning mt-2 mb-0">
                    ⏳ Starts soon
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseDashboard;
