import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Employees from "./pages/Employees";
import Leaves from "./pages/leave";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/employees" element={<Employees />} />
        <Route path="/leaves" element={<Leaves />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
