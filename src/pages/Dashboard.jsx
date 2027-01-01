import { useState } from "react";
import { COURSES } from "../constants/courses";
import { readJSON } from "../lib/storage";
import { getAccount, signOut } from "../lib/auth";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TimeTracker from "./TimeTracker";
import LeaveTracker from "./LeaveTracker";
import TodoBoard from "./TodoBoard";
import CourseCard from "../components/CourseCard";
import CourseProgress from "../components/CourseProgress";
import ContactPage from "./Contact";
import StudySchedule from "./StudySchedule";

/**
 * Dashboard main component rendering application views and navigation layout.
 * @param {Object} props - Component properties.
 * @param {Function} props.setUser - Callback function to set user session.
 * @param {boolean} props.darkMode - Flag indicating if dark theme is active.
 * @param {Function} props.setDarkMode - Callback function to toggle dark theme.
 * @returns {JSX.Element} The rendered Dashboard component.
 */
function Dashboard({ setUser, darkMode, setDarkMode }) {
  const [view, setView] = useState("dashboard");
  const [activeCourse, setActiveCourse] = useState(null);

  const user = getAccount();

  const getCourseProgress = (courseName, totalLessons) => {
    const data = readJSON(`course_${courseName}_summary`, null);

    return {
      completed: data?.completedLessons || 0,
      lessons: data?.totalLessons || totalLessons,
      progress: data?.progress || 0
    };
  };

  const openCourse = (course) => {
    setActiveCourse(course);
  };

  return (
    <div className="layout">
      <Sidebar
        currentView={view}
        setView={(v) => {
          setView(v);
          setActiveCourse(null);
        }}
        logout={() => {
          signOut();
          setUser(null);
        }}
      />

      <main className="main">
        {/* ✅ Pass darkMode props to Topbar */}
        <Topbar
          user={user}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* ================= COURSE PROGRESS PAGE ================= */}
        {activeCourse && (
          <CourseProgress
            course={activeCourse}
            goBack={() => {
              setActiveCourse(null);
            }}
          />
        )}

        {/* ================= DASHBOARD HOME ================= */}
        {!activeCourse && view === "dashboard" && (
          <>
            <div className="welcome">
              <h1>Welcome back, {user?.name} 👋</h1>
              <p>Always stay updated in your Desk Buddy</p>
            </div>

            <div className="cards">
              <div className="card">
                <h2>07h</h2>
                <span>Study</span>
              </div>

              <div className="card">
                <h2>75%</h2>
                <span>Progress</span>
              </div>

              <div className="card">
                <h2>10 / 15</h2>
                <span>Mocks</span>
              </div>
            </div>

            <h2>My Courses</h2>

            <div className="courses-grid">
              {COURSES.map(({ name, totalLessons, image }) => (
                <CourseCard
                  key={name}
                  title={name}
                  {...getCourseProgress(name, totalLessons)}
                  image={image}
                  onContinue={openCourse}
                />
              ))}
            </div>
          </>
        )}

        {/* ================= OTHER VIEWS ================= */}
        {!activeCourse && view === "schedule" && <StudySchedule />}
        {!activeCourse && view === "time" && <TimeTracker />}
        {!activeCourse && view === "todo" && <TodoBoard />}
        {!activeCourse && view === "leave" && <LeaveTracker />}
        {!activeCourse && view === "Contact" && <ContactPage />}
      </main>
    </div>
  );
}

export default Dashboard;
