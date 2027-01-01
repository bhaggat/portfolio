import { useSyncExternalStore } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import TechStack from "./components/TechStack";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Background3D from "./components/3d/Background3D";
import "./App.css";

const emptySubscribe = () => () => {};

function App() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <div className="app-container">
      {isClient && <Background3D />}
      <Header />
      <main>
        <Hero />
        <Approach />
        <TechStack />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      {isClient && <ScrollToTop />}
    </div>
  );
}

export default App;
