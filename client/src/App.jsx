import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import ProtectedRoute from "./components/protectedroute";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import CheckJob from "./pages/checkjob";
import History from "./pages/history";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/check" element={<ProtectedRoute><CheckJob /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        </Routes>
      </div>
    </>
  );
}

export default App;