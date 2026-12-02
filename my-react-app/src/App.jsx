import { BrowserRouter, Routes, Route } from "react-router-dom";
import home from "src/pages/Home";
import projects from "src/pages/Projects";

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
