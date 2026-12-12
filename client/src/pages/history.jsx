import { useEffect, useState } from "react";
import API from "../api";
import { verdictClass } from "../utils";

function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/jobs/history")
      .then((res) => setItems(res.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load history"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="center">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h2 className="page-title">Your Check History</h2>
      {items.length === 0 && <p className="center">No jobs checked yet.</p>}

      {items.map((item) => (
        <div key={item._id} className={`history-item ${verdictClass(item.verdict)}`}>
          <div className="history-top">
            <div>
              <h3>{item.title}</h3>
              <p className="muted">{item.company} • {new Date(item.createdAt).toLocaleString()}</p>
            </div>
            <div className="badge">{item.score}/100 • {item.verdict}</div>
          </div>
          {item.reasons.length > 0 && (
            <ul>
              {item.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default History;