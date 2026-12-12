import { Link } from "react-router-dom";
import { useAuth } from "../context/authcontext";

function Home() {
  const { user } = useAuth();

  return (
    <div className="hero">
      <h1>Spot Fake Job Offers Before They Scam You</h1>
      <p>
        Paste the job details and get a risk score from 0 to 100, with clear
        reasons why the job looks fake or genuine.
      </p>
      <Link to={user ? "/check" : "/register"} className="btn">
        {user ? "Check a Job" : "Get Started"}
      </Link>
    </div>
  );
}

export default Home;