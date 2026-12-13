
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../api";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function StudentLeaderboard({
  user,
  accessToken,
  onBack,
}) {
  const [leaderboards, setLeaderboards] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchLeaderboards = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await authenticatedFetch(
          `${API_BASE_URL}/api/exams/student/leaderboards`,
          {
            method: "GET",
          },
          accessToken
        );

        if (!response.ok) {
          throw new Error("Unable to load the leaderboard.");
        }

        const data = await response.json();

        if (!cancelled) {
          setLeaderboards(data.items || []);
          setSelectedIndex(0);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchLeaderboards();

    return () => {
      cancelled = true;
    };
  }, [accessToken]);

  const selectedLeaderboard = leaderboards[selectedIndex];

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "32px",
        background: "#f5f7fb",
        color: "#26394d",
        fontFamily: '"Segoe UI", sans-serif',
      }}
    >
      
    <button
    type="button"
    onClick={onBack}
    style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        border: "1px solid #dbeafe",
        borderRadius: "8px",
        background: "#eff6ff",
        color: "#2563eb",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.2s ease",
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.background = "#dbeafe";
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.background = "#eff6ff";
    }}
    >
    <span style={{ fontSize: "18px" }}>←</span>
    Back to Dashboard
    </button>


      <h1 style={{ marginTop: "24px" }}>🏆 Student Leaderboard</h1>

      <p style={{ color: "#64748b" }}>
        See how you rank against other students in your class and subject.
      </p>

      {loading && <p>Loading leaderboard...</p>}

      {error && (
        <p style={{ color: "#dc2626" }}>
          {error}
        </p>
      )}

      {!loading && !error && leaderboards.length === 0 && (
        <p>No leaderboard is available for your current enrollments yet.</p>
      )}

      {!loading && !error && selectedLeaderboard && (
        <>
          {leaderboards.length > 1 && (
            <div style={{ marginTop: "24px", marginBottom: "24px" }}>
              <label htmlFor="leaderboard-select">
                Select your class and subject:
              </label>

              <select
                id="leaderboard-select"
                value={selectedIndex}
                onChange={(event) =>
                  setSelectedIndex(Number(event.target.value))
                }
                style={{
                  display: "block",
                  marginTop: "8px",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  minWidth: "240px",
                }}
              >
                {leaderboards.map((item, index) => (
                  <option key={item.class_subject_id} value={index}>
                    {item.class_name} - {item.subject_name}
                  </option>
                ))}
              </select>
            </div>
          )}

          
<div
  style={{
    background: "linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)",
    padding: "28px",
    borderRadius: "16px",
    marginTop: "28px",
    marginBottom: "28px",
    border: "1px solid #dbeafe",
    boxShadow: "0 4px 16px rgba(37, 99, 235, 0.07)",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "16px",
      marginBottom: "24px",
    }}
  >
    <div>
      <p
        style={{
          margin: "0 0 6px",
          color: "#64748b",
          fontSize: "13px",
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: "0.7px",
        }}
      >
        Your leaderboard
      </p>

      <h2 style={{ margin: 0, fontSize: "21px", color: "#1e3a5f" }}>
        {selectedLeaderboard.class_name} - {selectedLeaderboard.subject_name}
      </h2>
    </div>

    <span style={{ fontSize: "32px" }}>🏆</span>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "16px",
    }}
  >
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
      }}
    >
      <p style={{ margin: "0 0 10px", color: "#64748b", fontSize: "14px" }}>
        Your Position
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "30px" }}>🥇</span>
        <strong style={{ fontSize: "28px", color: "#2563eb" }}>
          {selectedLeaderboard.student_rank
            ? `#${selectedLeaderboard.student_rank}`
            : "—"}
        </strong>
      </div>
    </div>

    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
      }}
    >
      <p style={{ margin: "0 0 10px", color: "#64748b", fontSize: "14px" }}>
        Your Average
      </p>

      <strong style={{ fontSize: "28px", color: "#15803d" }}>
        {selectedLeaderboard.student_average !== null
          ? `${selectedLeaderboard.student_average}%`
          : "—"}
      </strong>

      <div
        style={{
          height: "7px",
          background: "#e2e8f0",
          borderRadius: "10px",
          marginTop: "12px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min(
              100,
              Math.max(0, selectedLeaderboard.student_average || 0)
            )}%`,
            height: "100%",
            background: "#22c55e",
            borderRadius: "10px",
          }}
        />
      </div>
    </div>
  </div>
</div>


          <h2>Class Rankings</h2>

          {selectedLeaderboard.leaderboard.length === 0 ? (
            <p>No completed examination results are available yet.</p>
          ) : (
            <div
              style={{
                overflowX: "auto",
                background: "#ffffff",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr style={{ background: "#eaf0f6" }}>
                    <th style={{ padding: "14px" }}>Rank</th>
                    <th style={{ padding: "14px" }}>Student</th>
                    <th style={{ padding: "14px" }}>Average</th>
                    <th style={{ padding: "14px" }}>Exams Completed</th>
                  </tr>
                </thead>

                <tbody>
                  {selectedLeaderboard.leaderboard.map((student) => {
                    const isCurrentStudent =
                      String(student.student_id) === String(user?.id);

                    return (
                      <tr
                        key={student.student_id}
                        style={{
                          background: isCurrentStudent
                            ? "#e0f2fe"
                            : "#ffffff",
                          borderTop: "1px solid #e2e8f0",
                          fontWeight: isCurrentStudent ? "600" : "400",
                        }}
                      >
                        <td style={{ padding: "14px" }}>
                          {student.rank}
                        </td>

                        <td style={{ padding: "14px" }}>
                          {student.student_name}
                          {isCurrentStudent && " (You)"}
                        </td>

                        <td style={{ padding: "14px" }}>
                          {student.average_percentage}%
                        </td>

                        <td style={{ padding: "14px" }}>
                          {student.exams_completed}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
