import TacoBackground from "./components/TacoBackground";
import TacoMap from "./components/TacoMap";
import "./App.css";

function App() {
  return (
    <div className="app">
      <TacoBackground />
      <header className="app-header">
        <h1>
          <span className="header-taco">🌮</span> NYC Taco Tracker{" "}
          <span className="header-taco">🌮</span>
        </h1>
        <p className="subtitle">Find the best taco trucks across New York City</p>
      </header>
      <main className="map-wrapper">
        <TacoMap />
      </main>
    </div>
  );
}

export default App;
