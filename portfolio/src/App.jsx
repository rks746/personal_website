import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Education from "./pages/Education";
import Projects from "./pages/Projects";
import Writings from "./pages/Writings";

export default function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      <Navbar />

      <main className="pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/writings" element={<Writings />} />
        </Routes>
      </main>

    </div>
  );
}