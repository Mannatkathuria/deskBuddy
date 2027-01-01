import { useState, useEffect } from "react";
import { COURSES } from "../constants/courses";
import useStoredState from "../hooks/useStoredState";
import { isRecordList, writeJSON } from "../lib/storage";

function CourseProgress({ course, goBack }) {
  const storageKey = `course_${course}`;

  const TOTAL_LESSONS = COURSES.find((c) => c.name === course)?.totalLessons ?? 0;

  /* ================= LOAD TASKS ================= */
  const [tasks, setTasks] = useStoredState(storageKey, [], isRecordList);

  const [error, setError] = useState("");
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [progress, setProgress] = useState(0);

  /* ================= SAVE COURSE SUMMARY ================= */
  useEffect(() => {
    // Extra tasks must not push a course past 100%.
    const completed = Math.min(
      tasks.filter((t) => t.progress === 100).length,
      TOTAL_LESSONS
    );

    const percent =
      TOTAL_LESSONS === 0
        ? 0
        : Math.round((completed / TOTAL_LESSONS) * 100);

    writeJSON(`${storageKey}_summary`, {
      completedLessons: completed,
      totalLessons: TOTAL_LESSONS,
      progress: percent
    });
  }, [tasks, storageKey, TOTAL_LESSONS]);

  /* ================= ADD TASK ================= */
  const addTask = (event) => {
    event.preventDefault();
    if (!task || !deadline) {
      setError("Fill all fields.");
      return;
    }

    setError("");
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        task,
        deadline,
        progress,
        status:
          progress === 100 ? "Completed" : "In Progress"
      }
    ]);

    setTask("");
    setDeadline("");
    setProgress(0);
  };

  /* ================= DELETE TASK ================= */
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="panel">
      <button onClick={goBack} className="back-btn">
        ← Back
      </button>

      <h2>{course} – Progress Tracker</h2>

      {/* ADD TASK */}
      <form className="task-form" onSubmit={addTask}>
        <input
          aria-label="Topic or task"
          placeholder="Topic / Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="date"
          aria-label="Deadline"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        {/* safer progress selector */}
        <select
          aria-label="Status"
          value={progress}
          onChange={(e) =>
            setProgress(Number(e.target.value))
          }
        >
          <option value={0}>In Progress</option>
          <option value={100}>Completed</option>
        </select>

        <button type="submit">Add</button>
      </form>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {/* TABLE */}
      <div className="progress-table-wrapper">
  <table className="progress-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Progress</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.task}</td>
              <td>{t.status}</td>
              <td>{t.deadline}</td>
              <td>{t.progress}%</td>
              <td>
                <button
                  className="danger"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {tasks.length === 0 && (
            <tr>
              <td
                colSpan="5"
                style={{ textAlign: "center" }}
              >
                No tasks added yet
              </td>
            </tr>
          )}
        </tbody>
        </table>
</div>
    </div>
  );
}

export default CourseProgress;