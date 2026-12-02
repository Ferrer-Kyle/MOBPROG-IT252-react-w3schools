import { BrowserRouter, Routes, Route } from "react-router-dom";
import home from "./pages/home";
import projects from "./pages/projects";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
