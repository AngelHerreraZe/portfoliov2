import "./style/App.css";
import AppNavBar from "./components/AppNavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="main-container">
      <div className="pr-mesh" style={{ width: 560, height: 560, top: -160, left: -60, background: "radial-gradient(circle, #ff6ad5, transparent 65%)" }}></div>
      <div className="pr-mesh" style={{ width: 520, height: 520, top: -60, right: -120, background: "radial-gradient(circle, #7cc7ff, transparent 65%)", animationDelay: "-4s" }}></div>
      <div className="pr-mesh" style={{ width: 460, height: 460, top: 640, left: 520, background: "radial-gradient(circle, #ffe27d, transparent 65%)", animationDelay: "-8s", opacity: 0.28 }}></div>
      <AppNavBar />
      <Hero />
      <Projects />
      <Footer />
    </main>
  );
}

export default App;
