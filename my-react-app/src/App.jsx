import Home from "./pages/Home";
import Projects from "./pages/Projects";
import LegacyBadge from "./components/LegacyBadge";

function App() {
  return (
    <div>
      <LegacyBadge />

      <main>
        <Home />
        <Projects />
      </main>
    </div>
  );
}

export default App;
