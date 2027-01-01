import { useState, useEffect } from "react";
import useStoredState from "../hooks/useStoredState";
import { isRecordList, readItem, removeItem } from "../lib/storage";
import { getAccount } from "../lib/auth";

const isTimer = (t) =>
  Number.isFinite(t?.elapsed) && (t.startedAt === null || Number.isFinite(t.startedAt));

// Older versions saved only the start time of a running timer.
const loadLegacyTimer = () => ({
  startedAt: Number(readItem("runningStart")) || null,
  elapsed: 0,
});

function TimeTracker() {
  /* ================= USER ================= */
  const storedUser = getAccount();
  const userName = storedUser?.name || "User";

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 18) return "Good Afternoon";
    return "Good Evening";
  };

  /* ================= STATE ================= */
  // Time is derived from timestamps, so it stays correct after a reload,
  // a view change or a throttled background tab.
  const [timer, setTimer] = useStoredState("timer", loadLegacyTimer(), isTimer);
  const [sessions, setSessions] = useStoredState("sessions", [], isRecordList);
  const [now, setNow] = useState(() => Date.now());

  const isRunning = timer.startedAt !== null;
  const runningSeconds = isRunning ? Math.max(0, Math.floor((now - timer.startedAt) / 1000)) : 0;
  const seconds = timer.elapsed + runningSeconds;

  useEffect(() => {
    if (!isRunning) return undefined;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [isRunning]);

  /* ================= FORMAT TIME ================= */
  const formatTime = (total) => {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;

    return `${String(h).padStart(2, "0")} : ${String(m).padStart(
      2,
      "0",
    )} : ${String(s).padStart(2, "0")}`;
  };

  /* ================= TIMER ================= */

  const start = () => {
    const startedAt = Date.now();
    setNow(startedAt);
    setTimer((t) => ({ ...t, startedAt }));
  };

  const stop = () => {
    const end = Date.now();
    const duration = Math.floor((end - timer.startedAt) / 1000);
    const clock = (time) =>
      new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setTimer({ startedAt: null, elapsed: timer.elapsed + duration });

    if (duration > 0) {
      setSessions((prev) => [
        { id: end, duration, start: clock(timer.startedAt), end: clock(end) },
        ...prev,
      ]);
    }
  };

  const reset = () => {
    removeItem("runningStart");
    setTimer({ startedAt: null, elapsed: 0 });
  };

  /* ================= DAILY TOTAL ================= */

  // A session id is the time it ended.
  const today = new Date().toDateString();
  const todaySessions = sessions.filter((s) => new Date(s.id).toDateString() === today);
  const totalToday = todaySessions.reduce((acc, s) => acc + s.duration, 0);

  /* ================= CLOCK ANGLES ================= */
  const secondAngle = (seconds % 60) * 6;
  const minuteAngle = ((seconds / 60) % 60) * 6;
  const hourAngle = ((seconds / 3600) % 12) * 30;

  /* ================= UI ================= */

  return (
    <div className="tracker-container">
      {/* MAIN CARD */}
      <div className="tracker-card">
        <h3 className="greeting">
          {getGreeting()}, {userName} 👋
        </h3>

        <h2 className="tracker-title">Track Your Time</h2>

        <div className={`status ${isRunning ? "running" : "stopped"}`}>
          {isRunning ? "● Tracking Time" : "● Stopped"}
        </div>

        {/* CLOCK */}
        <svg width="220" height="220" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="white" stroke="#296374" strokeWidth="8" />

          <line
            x1="100"
            y1="100"
            x2="100"
            y2="55"
            stroke="#296374"
            strokeWidth="6"
            transform={`rotate(${hourAngle},100,100)`}
          />

          <line
            x1="100"
            y1="100"
            x2="100"
            y2="40"
            stroke="#629FAD"
            strokeWidth="4"
            transform={`rotate(${minuteAngle},100,100)`}
          />

          <line
            x1="100"
            y1="105"
            x2="100"
            y2="30"
            stroke="#e11d48"
            strokeWidth="2"
            transform={`rotate(${secondAngle},100,100)`}
          />
        </svg>

        <h1 className="time-display">{formatTime(seconds)}</h1>

        <div className="controls">
          {!isRunning ? (
            <button className="primary-btn" onClick={start}>
              ▶ Start
            </button>
          ) : (
            <button className="primary-btn" onClick={stop}>
              ⏸ Pause
            </button>
          )}

          <button className="secondary-btn" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      {/* SESSION PANEL */}
      <div className="session-card">
        <h3>Today&rsquo;s Sessions</h3>

        <div className="daily-total">
          Total Today: <strong>{formatTime(totalToday)}</strong>
        </div>

        {todaySessions.length === 0 ? (
          <p className="empty">Start tracking to record your first session 🚀</p>
        ) : (
          todaySessions.map((s) => (
            <div key={s.id} className="session-item">
              ⏱ {s.start} — {s.end}
              <span>{formatTime(s.duration)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TimeTracker;
