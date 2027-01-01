import { useState } from "react";
import useStoredState from "../hooks/useStoredState";
import { isRecordList } from "../lib/storage";

const houses = ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];

const houseColors = {
  Gryffindor: "#7f1d1d",
  Slytherin: "#14532d",
  Ravenclaw: "#1e3a8a",
  Hufflepuff: "#92400e",
};

function TodoBoard() {
  const [tasks, setTasks] = useStoredState("hp_tasks", [], isRecordList);
  const [text, setText] = useState("");

  const addTask = (event) => {
    event.preventDefault();
    if (!text.trim()) return;

    const randomHouse = houses[Math.floor(Math.random() * houses.length)];

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        status: "todo",
        house: randomHouse,
      },
    ]);
    setText("");
  };

  const moveTask = (id, status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const renderColumn = (title, status) => (
    <div className="hp-column">
      <h3>{title}</h3>

      {tasks
        .filter((t) => t.status === status)
        .map((task) => (
          <div
            key={task.id}
            className="hp-card"
            style={{ borderLeft: `6px solid ${houseColors[task.house]}` }}
          >
            <p>{task.text}</p>
            <span className="house">{task.house}</span>

            <div className="actions">
              {status !== "todo" && (
                <button aria-label="Move to To Do" onClick={() => moveTask(task.id, "todo")}>
                  ⬅
                </button>
              )}
              {status !== "progress" && (
                <button
                  aria-label="Move to In Progress"
                  onClick={() => moveTask(task.id, "progress")}
                >
                  🪄
                </button>
              )}
              {status !== "done" && (
                <button aria-label="Mark as done" onClick={() => moveTask(task.id, "done")}>
                  ✔
                </button>
              )}
              <button
                className="delete"
                aria-label="Delete task"
                onClick={() => deleteTask(task.id)}
              >
                ✖
              </button>
            </div>
          </div>
        ))}
    </div>
  );

  return (
    <div className="hp-board">
      <h2>🪄 Wizard Tasks Board</h2>

      <form className="add-task" onSubmit={addTask}>
        <input
          aria-label="New task"
          placeholder="Write your magical task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Cast Spell ✨</button>
      </form>

      <div className="hp-grid">
        {renderColumn("📜 To Do", "todo")}
        {renderColumn("⚡ In Progress", "progress")}
        {renderColumn("🏆 Done", "done")}
      </div>
    </div>
  );
}

export default TodoBoard;
