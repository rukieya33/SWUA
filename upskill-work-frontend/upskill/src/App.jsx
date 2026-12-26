import { useState } from "react";
import {Link, Navigate, Outlet, Route, Routes} from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";

function Home() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <p>Your courses and available work will go here.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <button onClick={() => logout().catch(() => setError("Couldn’t log out. Try again."))}>Log out</button>
    </main>
  );
}

export default function App() {
  return (
      <div>
          <nav style={{ display: "flex", gap: "1rem", padding: "1rem", borderBottom: "1px solid #ccc" }}>
              <Link to="/">Home</Link>
              <Link to="/skills">Skills</Link>
          </nav>
          <main style={{ padding: "1rem" }}>
              {/* Child routes render here */}
              <Outlet />
          </main>
      </div>
    // <Routes>
    //   <Route path="/login" element={<Login />} />
    //   <Route path="/register" element={<Register />} />
    //   <Route element={<ProtectedRoute />}>
    //     <Route path="/" element={<Home />} />
    //   </Route>
    //   <Route path="*" element={<Navigate to="/" replace />} />
    // </Routes>
  );
}
