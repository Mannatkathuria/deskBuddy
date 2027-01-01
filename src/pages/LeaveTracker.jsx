import { useState } from "react";
import useStoredState from "../hooks/useStoredState";
import { isRecordList } from "../lib/storage";

/* ======================
   MAIN COMPONENT
====================== */
function LeaveTracker() {
  const today = new Date();

  const [workingDays, setWorkingDays] = useStoredState("workingDays", 200, Number.isFinite);

  const [leaves, setLeaves] = useStoredState("leaveData", [], isRecordList);

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [selectedDate, setSelectedDate] = useState(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const addLeave = (event) => {
    event.preventDefault();
    if (!reason.trim()) return setError("Please enter a reason.");
    setError("");

    // One leave per day.
    if (!leaves.some((l) => l.date === selectedDate)) {
      setLeaves([...leaves, { date: selectedDate, reason: reason.trim() }]);
    }
    setSelectedDate(null);
    setReason("");
  };

  const leaveCount = leaves.length;
  const leavePercent = workingDays
    ? Math.min(100, Math.round((leaveCount / workingDays) * 100))
    : 0;

  return (
    <div className="panel">
      <h2>Leave Tracker</h2>

      {/* WORKING DAYS */}
      <div className="leave-input">
        <label htmlFor="working-days">Total Working Days</label>
        <input
          id="working-days"
          type="number"
          value={workingDays}
          min="0"
          onChange={(e) => setWorkingDays(Math.max(0, Number(e.target.value)))}
        />
      </div>

      {/* DONUT */}
      <DonutChart percent={leavePercent} />
      <p className="leave-count">
        Leaves Taken: <b>{leaveCount}</b> / {workingDays}
      </p>

      {/* CALENDAR */}
      <Calendar
        month={month}
        year={year}
        setMonth={setMonth}
        setYear={setYear}
        leaves={leaves}
        onSelectDate={setSelectedDate}
      />

      {/* MODAL */}
      {selectedDate && (
        <div className="leave-modal">
          <form
            className="leave-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Add leave"
            onSubmit={addLeave}
          >
            <h4>Add Leave</h4>
            <p>{selectedDate}</p>

            <input
              aria-label="Reason"
              // Focus belongs in the dialog that the user has just opened.
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              onKeyDown={(e) => e.key === "Escape" && setSelectedDate(null)}
              placeholder="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="modal-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setSelectedDate(null)}>
                Cancel
              </button>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

export default LeaveTracker;

/* ======================
   CALENDAR
====================== */
function Calendar({ month, year, setMonth, setYear, leaves, onSelectDate }) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const leaveDates = leaves.map((l) => l.date);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else setMonth(month - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else setMonth(month + 1);
  };

  return (
    <div className="calendar-wrapper">
      {/* HEADER */}
      <div className="calendar-header">
        <button type="button" aria-label="Previous month" onClick={prevMonth}>◀</button>
        <h4>
          {new Date(year, month).toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h4>
        <button type="button" aria-label="Next month" onClick={nextMonth}>▶</button>
      </div>

      {/* DAYS */}
      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="day-label">{d}</div>
        ))}

        {Array(firstDay).fill("").map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {[...Array(daysInMonth)].map((_, i) => {
          const dateStr = `${year}-${month + 1}-${i + 1}`;
          const isLeave = leaveDates.includes(dateStr);

          return (
            <button
              type="button"
              key={i}
              className={`day ${isLeave ? "leave" : ""}`}
              aria-label={isLeave ? `${dateStr}, on leave` : dateStr}
              onClick={() => onSelectDate(dateStr)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ======================
   DONUT CHART
====================== */
function DonutChart({ percent }) {
  const dash = percent * 3.77;

  return (
    <div className="donut">
      <svg width="160" height="160">
        <circle
          cx="80"
          cy="80"
          r="60"
          stroke="#e5e7eb"
          strokeWidth="14"
          fill="none"
        />
        <circle
          cx="80"
          cy="80"
          r="60"
          stroke="#ef4444"
          strokeWidth="14"
          fill="none"
          strokeDasharray={`${dash} 999`}
          transform="rotate(-90 80 80)"
        />
        <text
          x="50%"
          y="50%"
          dy="8"
          textAnchor="middle"
          fontSize="22"
          fontWeight="700"
        >
          {percent}%
        </text>
      </svg>
      <p>Leave %</p>
    </div>
  );
}

