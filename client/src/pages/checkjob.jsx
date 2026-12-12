import { useState } from "react";
import API from "../api";
import { verdictClass } from "../utils";

function CheckJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    email: "",
    salary: "",
    description: "",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await API.post("/jobs/check", {
        ...form,
        salary: Number(form.salary),
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="card wide">
      <h2>Check a Job Offer</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Job title" value={form.title} onChange={handleChange} required />
        <input name="company" placeholder="Company name" value={form.company} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Recruiter email" value={form.email} onChange={handleChange} required />
        <input name="salary" type="number" placeholder="Monthly salary (number)" value={form.salary} onChange={handleChange} />
        <textarea name="description" rows="5" placeholder="Paste the job description here" value={form.description} onChange={handleChange} required />
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Checking..." : "Check Job"}
        </button>
      </form>

      {result && (
        <div className={`result ${verdictClass(result.verdict)}`}>
          <h3>{result.verdict}</h3>
          <p className="score">Risk Score: {result.score} / 100</p>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${result.score}%` }}></div>
          </div>
          {result.reasons.length > 0 ? (
            <ul>
              {result.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          ) : (
            <p>No red flags found. Still, always verify the company yourself.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CheckJob;